import { CSInputs, Instance } from "cs_script/point_script";

// NAV guides pathfinding. Combat strafing and local avoidance can cross its edges.
// The bounds include room for the pawn to stop before touching a hazard.
function guardEdge(pawn, p) {
    const x = Math.abs(p.x);
    if (x > 860 || p.y < -780 || p.y > 1292 || p.z < 52 || p.z > 1010) return;

    const v = pawn.GetAbsVelocity();
    let vx = v.x;
    let vy = v.y;

    // Mirror each box about X = 0. Limit only the velocity into the closest edge.
    function avoid(left, near, right, far) {
        const dx = Math.max(left - x, x - right);
        const dy = Math.max(near - p.y, p.y - far);
        const distance = Math.max(dx, dy);
        if (distance > 16 || distance < -24) return;

        // Ease down over the last 16 units. Nudge back if pushed over the line.
        const limit = Math.max(-110, 16 * (distance - 3));
        if (dx > dy) {
            const sign = (x - right > left - x ? 1 : -1) * (p.x < 0 ? -1 : 1);
            if (sign * vx < -limit) vx = -sign * limit;
        } else {
            const sign = p.y - far > near - p.y ? 1 : -1;
            if (sign * vy < -limit) vy = -sign * limit;
        }
    }

    if (p.z < 326) {
        // Keep strafing bots off the four spawn ladders at both floor heights.
        if (p.z < 260 && Math.abs(x - 304) < 56) {
            avoid(264, -757, 344, -689);
            avoid(264, 1201, 344, 1269);
        }
        // Main pool, including the low boards and side board approaches.
        avoid(-Infinity, -536, 438, 1048);
        if (p.z > 152) avoid(-Infinity, -564, 60, 1076);
        if (x > 622) {
            // Keep the dry ramp across each side shaft open.
            avoid(644, 152, 824, 218);
            avoid(644, 294, 824, 360);
        }
    } else if (p.z >= 450 && p.z < 680) {
        // Two sloping sections of the central bridge and the middle boards.
        avoid(76, -525, 430, 104);
        avoid(76, 400, 430, 1028);
        avoid(208, -571, 304, -385);
        avoid(208, 885, 304, 1075);
    } else if (p.z >= 864) {
        avoid(208, -158, 304, 38);
        avoid(208, 466, 304, 662);
    }
    if (vx !== v.x || vy !== v.y) pawn.Move({ velocity: { x: vx, y: vy, z: v.z } });
}

// Bots often turn back at the landing instead of checking the upper hall.
// Take one passing bot per stairwell up to the hall, then let it choose its route.
// The west stairs are a half turn about (0, 256) from the east stairs.
const ascent = [
    [914, 246], [914, -112], [1110, -112], [1110, 450],
    [724, 450], [724, 256], [244, 256],
];
const trips = new Map();
const used = new Set();
let roundActive = false;

Instance.OnRoundStart(() => {
    roundActive = true;
    used.clear();
    trips.clear();
});
Instance.OnRoundEnd(() => {
    roundActive = false;
    trips.clear();
});
Instance.OnPlayerReset(({ player }) => trips.delete(player));
Instance.OnPlayerDamage(({ player }) => trips.delete(player));
Instance.OnBotControl(({ controller }) => trips.delete(controller.GetControlledBotPawn()));

function tryStairs(pawn, p, now) {
    const x = Math.abs(p.x);
    let trip = trips.get(pawn);
    if (!trip && (p.z < 135 || p.z > 142 || x < 835 || x > 1572 || Math.abs(p.y - 256) > 46)) return;
    if (pawn.IsInputPressed(CSInputs.ATTACK) || pawn.IsInputPressed(CSInputs.ATTACK2)) {
        trips.delete(pawn);
        return;
    }

    const v = pawn.GetAbsVelocity();
    if (!trip) {
        const side = Math.sign(p.x);
        if (used.has(side) || Math.hypot(v.x, v.y) < 110 || !pawn.GetGroundEntity()) return;
        used.add(side);
        trip = { side, index: 0, best: Infinity, expires: now + 15, until: now + 1 };
        trips.set(pawn, trip);
    }

    // Stop trying if blocked, off course, or no longer moving on the stairs.
    if (now > trip.until || now > trip.expires || p.z < 126 || Math.sign(p.x) !== trip.side) {
        trips.delete(pawn);
        return;
    }
    const [tx, ty] = ascent[trip.index];
    const dx = trip.side * tx - p.x;
    const dy = 256 + trip.side * (ty - 256) - p.y;
    const distance = Math.hypot(dx, dy);
    if (distance < 38) {
        if (++trip.index === ascent.length) trips.delete(pawn);
        trip.best = Infinity;
        return;
    }
    if (distance < trip.best - 10) {
        trip.best = distance;
        trip.until = now + 1;
    }
    if (!pawn.GetGroundEntity()) return;

    // Steer on the ground only. Leave aiming, collisions and gravity to CS2.
    const ax = 190 * dx / distance - v.x;
    const ay = 190 * dy / distance - v.y;
    const blend = Math.min(1, 48 / Math.max(1, Math.hypot(ax, ay)));
    pawn.Move({ velocity: { x: v.x + ax * blend, y: v.y + ay * blend, z: v.z } });
}

function guardBots() {
    const now = Instance.GetGameTime();
    for (const controller of Instance.GetAllPlayerControllers()) {
        if (!controller.IsBot()) continue;
        const pawn = controller.GetPlayerPawn();
        // During a takeover the current controller is the human playing the bot.
        if (!pawn?.IsAlive() || !pawn.GetPlayerController()?.IsBot()) continue;
        const p = pawn.GetAbsOrigin();
        if (roundActive) tryStairs(pawn, p, now);
        guardEdge(pawn, p);
    }
    Instance.SetNextThink(now + 1 / 64);
}

Instance.SetThink(guardBots);
Instance.SetNextThink(Instance.GetGameTime() + 1 / 64);

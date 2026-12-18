# BellSwap

A browser-only school cover planner. Download **index.html** and open it in a modern browser. No sign-in, installation, network access or student records are needed.

## Try a staffing decision in 30 seconds

1. Leave Asha and Ravi marked away. Eight lessons need supervision.
2. Change the daily cover cap to **1**. Five lessons have cover. See the orange gaps and the capacity suggestion.
3. Raise it to **2**. All eight lessons have cover. Seven match the original subject.
4. Click **Mira / P2** in Staff availability. Nobody else has that period free, so 9B is left open. Click again to restore it.
5. Review the assignments and use **Print sheet** or **CSV**.

[Sample printable cover sheet](Sample-sheet.pdf)

## Why first-available fails

Suppose two classes need help in periods 1 and 2. Mira is free in both, Dev only in period 1, and each can take one extra lesson. Assigning Mira first leaves period 2 empty. BellSwap can move the first assignment to Dev and reserve Mira for period 2.

## How it works

The solver builds a flow network with one unit of demand per lesson. Each available teacher-period has capacity one. Teacher-to-sink edges cost successive odd numbers so the total load cost is the sum of squared loads. A cross-subject assignment costs an additional 1,000, larger than the maximum possible load penalty of 288 for this demo. Shortest augmenting paths with reverse edges let the planner revise earlier choices. It exhausts possible assignments before comparing subject fit and workload.

Run `node test.cjs` with Node.js to test the embedded solver. The tests need no dependencies.

## Scope

This prototype uses eight fictional teachers, fixed subjects and six periods. Edit the lesson codes in the timetable to simulate another day. Period blocks reset when applying a new timetable. Reloading resets all changes. The planner does not check qualifications, room distances, legal staffing ratios or local duty policies. A coordinator should review every assignment.

Built locally with Codex assistance. Kepler Cloud was tried during development but returned no code. No production school data was used.

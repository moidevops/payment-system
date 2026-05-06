# Incident Report: Payment Commission Bug

## Bug Discovery
- Found using: git bisect
- Problematic commit: 1157778a
- Author: MoiDevOps

## Root Cause
The bug was introduced in the "Optimize commission calculation" commit where:
1. Commission field changed from `amount * commission` to just `commission` (the rate)
2. Возвращалось значение ставки вместо суммы

## Fix Applied
- Reverted commit: 567c4f1
- Fix commit: 691c377
- Verification: расчет вручную (количество * ставку)

## Stash Usage
- Stashed work: Progressive commission feature + analytics.js
- Stash command used: git stash push -u -m "WIP: Progressive commission feature"
- Recovery successful: Yes

## Reflog Recovery
- Lost commit: Add progressive commission calculation
- Recovery command: git cherry-pick 8cd13ac
- Restored SHA: 8cd13ac

## Lessons Learned
1. git bisect позволяет быстро найти проблемный коммит даже без запуска кода
2. git stash -u спасает неотслеживаемые файлы при срочном переключении
3. git reflog всегда выручает после случайного reset --hard

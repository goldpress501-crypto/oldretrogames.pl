# Mapa kodu ViceTown

Do poprawki wyślij Claude: ten plik + tylko ten plik z js/, którego dotyczy zmiana.
Folderów js/dane/ i a/ nie wysyłaj (obrazy i dźwięki).
Kolejność <script> w index.html musi zostać taka sama.

| plik | KB | funkcje |
|---|---|---|
| js/01-glos-i-start.js | 34 | adiszStop, adisz, trNode, setLang, rect, disc, palm, artTitle, art, box, bag, winTex, inst, paint, facade, makeWindows, textured, balconies, building, entrances, tree |
| js/02-drzewa-i-ludzie.js | 34 | leafy, bush, benchParts, bench, prop, hospital, merge, lights, look, upper, headParts, legB, armB, dressCashier, headList, npcParts |
| js/03-npc-i-bronie.js | 21 | addNpc, person, kneeify, kneel, ped, walkPeds, seg, gunParts, rightHand, leftHand, makeRig, stock |
| js/04-sklepy-budynki.js | 19 | product, prism, vestModel, slant, gunShop, paintSky |
| js/05-auta.js | 31 | side, sitLegs, sitArms, sit, pane, interior, CARPAINT, car, makeDrvArms, driverArms, shift, gearTick, dashDraw, gearHud, gable, zebra, traffic, accident, crashEnd, crashTick |
| js/06-dzwiek-i-animacje.js | 20 | part, tube, lathe, sneaker, bone, makeHand, joint, viewLegs, viewArms, animate, audio, tone, noise, sfx, drawScreen, tune, eqDraw, radioSync, radioTick |
| js/07-zniszczenia-i-wsiadanie.js | 26 | bits, knock, chunk, crunch, dent, crashStep, shatter, damageFx, around, door, smash, stepRun, rest, sitPose, walkTo, enter, lockpick, leave, useF, shopClosed, keepersTick, shopTick, nearCar, runner, eject, extras, smallList, cull, ui, collide |
| js/08-pieniadze-ekwipunek.js | 19 | toInv, payCart, theftTick, shelfItem, takeItem, keepCar, save, dress, glyph, blip, openPanel, closePanel, card, pay, fill, consume |
| js/09-ubrania-i-trzymanie-broni.js | 20 | makeBand, dressExtra, fitPose, fitShow, fitPick, fitFill, openFit, closeFit, atCounter, ik, freeHands, holdGun, magPose, limb, viewGun, bus, burst, smp, snd, gunSound, click_, boomSound, puffFx, partsTick, hole |
| js/10-strzelanie.js | 24 | slab, cast, fallTick, shotPed, knockPed, woundTick, fearTick, shootCab, tone_horn, runTick, mark, damageCar, explode, wrecksTick, reload, punchHit, stabKnife, shoot, lifeTick, shopDoors, sayClerk, startTalk, talkDraw, openVest, openWall, closeWall, closeShop, browse, wallDraw, buyGun, buyAmmo, shopKey, shopView |
| js/11-mapa-gps.js | 35 | buildRoads, snapRoad, findRoute, drawRoute, gpsTick, setGoal, toMap, toWorld, poly, solid3, label, drawMap, mapClick, openMap, closeMap, lock, free, radioWheel, wheel, syncWheel, aimWheel, pickWheel, equip, cycle, lv, train, menuTab, replayUI, toggle, size, apply, scream, panic, die, deathTick, breakGlass, hurt, foodModel |
| js/12-jedzenie-policja-gang.js | 65 | startEat, eatAnim, endEat, fxTick, sitTick, crime, clearWanted, spawnCop, copTick, radar, sendUnit, crew, copFire, steer, walled, sees, pursue, huntTick, later, dropCar, allDoors, partner, flankTick, copExit, scareTick, unitTick, wantedTick, hairDo, cutMenu, snip, startBarber, lockTick, endBarber, barberView, decorate, rebuild, gateTick, carFx, dressGotta, talk, next, roam, spawnVan, seat, enter, board, walk, out, rob, take, packTick, police, chase, gottShoot, jaker, house, bye, drop_, reset, fail, choose, leaveAll, end, clear, restore, hush |
| js/13-misja2.js | 65 | goal, noGoal, bandana, wear, unwear, dressGucci, makeGucci, armGun, step_, stand, sitIn, outOf, board, follow, crew_, vanNear, buildStop, gangster, gangTick, tracer, removeGang, purpleCar, weedPlant, buildCellar, buildHouse, setDoor, buildCamp, sitGucci, knock, startCut, cutReach, cutTick, houseUse, clearArea, restore, ambushSpot, startAmbush, holdVan, carsTick, coverTick, gottFight, talkWin, fade, vestAsk, shopUse, allies, counter, cine, arm, talkStop, talkClan, twoDays, stopRap, closePC, openPC, startJob, jobTick, tourTick, complete, buildFlat, flatDoor, clanUp, officeClose, officeOpen, taskTick, flatTick, reset |
| js/14-konsola-i-dom.js | 31 | raceGame, update, draw, loop, close |
| js/15-miasta-i-klub.js | 33 | cityGreen, cityLamp, cityTower, clubFlee, out_, danceTick, clubView, clubCam, tripEnd, trip, bigClub |
| js/16-misje-poboczne.js | 31 | deal, wearStrap, packPose, packRest, packStart, packStep, packEnd, lootBag, robTick, startChase, respot, chaseTick, basketModel, basketTick, swim |
| js/17-petla-gry.js | 20 | keepDry, step, dbGun, driveby, camClip, view, loop, crossHud, hudDraw, bumpPeds, handsUp |
| js/18-telefon.js | 36 | show, close, page, home, news, phone, sms, chat, settings, net, clips, anim, faceOf, portrait, hangUp, ringIn, decline, arrange, answer, makeHeavy, heavyTick, runOut, hijack, jackTick, hornLoad, hornPlay, hornAt, walkStep, sitBus, addRadio, busTake, busIn, busOut, boxStart, boxEnd, boxLoop |
| js/19-dotyk.js | 1 |  |
| js/20-jezyki.js | 6 | stick, look, btn, frame |
| js/21-salon.js | 2 | salon samochodowy (salonUse, salonFill) |

function drawWave (s: string) {
    basic.clearScreen()
    if (s == "SQ") {
        basic.showLeds(`
            # # . # #
            # # . # #
            # . # . #
            # . # . #
            . . # . .
            `)
    } else if (s == "TR") {
        basic.showLeds(`
            . . # . .
            . # . # .
            # . . . #
            . . . . .
            . . . . .
            `)
    } else if (s == "SW") {
        basic.showLeds(`
            . . # . #
            . # # # #
            # # # # #
            . . . . .
            . . . . .
            `)
    } else if (s == "SN") {
        basic.showLeds(`
            . # . . .
            # . # . .
            . . . # .
            . . . . #
            . . . . .
            `)
    } else {
        basic.showLeds(`
            # . # . #
            . # . # .
            # . # . #
            . # . # .
            # . # . #
            `)
    }
}
function doEvent (t: string) {
    if (currentRoom == 0) {
        if (t == "2") {
            drawWave("SN")
            for (let j = 520; j >= 320; j -= 50) {
                music.playTone(j, 80)
            }
basic.showString("ZZZ (A=WAKE)")
            while (!(input.buttonIsPressed(Button.A))) {
                basic.showLeds(`
                    # # # # .
                    . . . # .
                    . . # . .
                    . # . . .
                    # # # # .
                    `)
                basic.pause(400)
            }
            sleepy = 0
            wokeUp = true
            voice("K")
            basic.showString("OHAYO!")
        } else if (t == "3") {
            if (wokeUp && !(gotG)) {
                gotG = true
                wokeUp = false
                setR0(2, 2, "G")
                unlock("GLASSES")
            } else {
                voice("K")
                basic.showString("LEGENDARY GIRL A!")
                sleepy += 1
            }
        } else if (t == "4") {
            voice("K")
            basic.showString("PS2! PRESS B!")
            basic.clearScreen()
            basic.pause(randint(800, 1600))
            basic.showIcon(IconNames.Target)
            st = input.runningTime()
            while (!(input.buttonIsPressed(Button.B))) {
                basic.pause(10)
            }
            ms = input.runningTime() - st
            sleepy += 1
            if (ms < 450 && !(gotP)) {
                gotP = true
                setR0(5, 6, "P")
                unlock("PS2 PAD")
            } else {
                voice("K")
                basic.showString("S RANK! " + ms + "MS")
            }
        } else if (t == "5") {
            basic.showString("DOOR: B=RADIO")
            basic.pause(400)
            if (input.buttonIsPressed(Button.B)) {
                voice("K")
                radio.sendString("VISIT")
                basic.showString("SENT!")
            } else {
                currentRoom = 1
                basic.showString("LIVING ROOM")
            }
        } else if (t == "G") {
            voice("K")
            basic.showString("GLASSES!")
        } else if (t == "S") {
            voice("D")
            basic.showString("SUNGLASSES!")
        } else if (t == "R") {
            voice("A")
            basic.showString("RIBBON!")
        } else if (t == "P") {
            voice("K")
            basic.showString("PS2 PAD!")
        } else if (t == "V") {
            voice("G")
            basic.showString("KAGAMI: HOMEWORK?!")
        }
    } else if (currentRoom == 1) {
        if (t == "5") {
            voice("D")
            if (sleepy >= 2 && !(gotS)) {
                gotS = true
                sleepy = 0
                setR0(6, 2, "S")
                unlock("SUNGLASSES")
            } else {
                basic.showString("SOJIRO: OKIRO!")
            }
        } else if (t == "6") {
            voice("K")
            basic.showString("CHOCO CORNET!")
        }
    } else {
        if (t == "6") {
            voice("A")
            basic.showString("MASH B!")
            end = input.runningTime() + 4000
            while (input.runningTime() < end) {
                if (input.buttonIsPressed(Button.B)) {
                    sc += 100
                    drawWave("SQ")
                    music.playTone(400 + sc, 60)
                    basic.pause(150)
                }
            }
            if (sc >= 500 && !(gotR)) {
                gotR = true
                setR0(2, 6, "R")
                voice("A")
                unlock("RIBBON")
            } else {
                basic.showString("SCORE: " + sc)
            }
        } else if (t == "5") {
            currentRoom = 0
            basic.showString("KONATA ROOM")
        }
    }
    kx = 4
    ky = 4
}
function voice (c: string) {
    if (c == "K") {
        drawWave("SQ")
        for (let f = 620; f <= 920; f += 75) {
            music.playTone(f, 45)
        }
    } else if (c == "D") {
        drawWave("SW")
        for (let g = 280; g >= 180; g -= 25) {
            music.playTone(g, 65)
        }
    } else if (c == "G") {
        drawWave("TR")
        for (let h = 780; h >= 540; h -= 60) {
            music.playTone(h, 50)
        }
    } else {
        drawWave("SN")
        for (let i = 880; i <= 1280; i += 100) {
            music.playTone(i, 40)
        }
drawWave("NS")
        music.playTone(1400, 35)
        music.playTone(900, 35)
    }
    basic.clearScreen()
}
function setR0 (x: number, y: number, ch: string) {
    r0[y] = "" + r0[y].substr(0, x) + ch + r0[y].substr(x + 1)
}
input.onButtonPressed(Button.A, function () {
    if (watchMode) {
        hours = hours % 12 + 1
        basic.showNumber(hours)
    } else {
        currentRoom = (currentRoom + 1) % 3
        kx = 4
        ky = 4
        basic.showString("ROOM " + (currentRoom + 1))
    }
})
function getTile (x: number, y: number) {
    if (x < 0 || x > 8 || y < 0 || y > 8) {
        return "1"
    }
    return currentRoom == 0 ? r0[y].charAt(x) : (currentRoom == 1 ? r1[y].charAt(x) : r2[y].charAt(x))
}
radio.onReceivedString(function (msg) {
    if (msg == "VISIT") {
        voice("G")
        setR0(3, 3, "V")
        basic.showString("KAGAMI VISITED!")
    }
})
input.onButtonPressed(Button.AB, function () {
    watchMode = !(watchMode)
    basic.clearScreen()
    if (watchMode) {
        basic.showString("WATCH")
    }
})
input.onButtonPressed(Button.B, function () {
    if (watchMode) {
        minutes = (minutes + 1) % 60
        basic.showNumber(minutes)
    } else {
        basic.showString("ITEMS: " + itemsCount() + "/4")
    }
})
input.onGesture(Gesture.Shake, function () {
    if (!(watchMode)) {
        basic.clearScreen()
        for (let y = 0; y <= 4; y++) {
            for (let x = 0; x <= 4; x++) {
                t = getTile(x * 2, y * 2)
                if (Math.abs(kx - x * 2) <= 1 && Math.abs(ky - y * 2) <= 1) {
                    led.plotBrightness(x, y, 255)
                } else if (t == "1") {
                    led.plotBrightness(x, y, 35)
                } else if (t != "0") {
                    led.plotBrightness(x, y, 140)
                }
            }
        }
        basic.pause(1500)
    }
})
function itemsCount () {
    return (gotG ? 1 : 0) + (gotS ? 1 : 0) + (gotR ? 1 : 0) + (gotP ? 1 : 0)
}
function unlock (name: string) {
    voice("K")
    basic.showLeds(`
        . . # . .
        . # # # .
        # # # # #
        . # # # .
        . # . # .
        `)
    basic.pause(400)
    basic.showString("GOT " + name + " " + itemsCount() + "/4")
    if (itemsCount() == 4 && !(finale)) {
        finale = true
        voice("A")
        basic.showString("100% COMPLETE!")
    }
}
let c = ""
let b = false
let u = ""
let ny = 0
let nx = 0
let lastTick = 0
let t = ""
let watchMode = false
let sc = 0
let end = 0
let ms = 0
let st = 0
let wokeUp = false
let sleepy = 0
let r0: string[] = []
let ky = 0
let kx = 0
let hours = 0
let gotP = false
let gotR = false
let gotS = false
let gotG = false
let finale = false
let currentRoom = 0
// Lucky Star no Mori - Universal BBC micro:bit Demake (V1 & V2 Compatible, 0 Errors)
let minutes = 0
hours = 12
kx = 4
ky = 4
radio.setGroup(77)
music.setTempo(95)
let intro = [
659,
659,
587,
523,
587,
659,
784,
659
]
for (let n of intro) {
    music.playTone(n, music.beat(BeatFraction.Quarter))
    basic.pause(40)
}
voice("K")
basic.showString("NO MORI")
r0 = [
"000111000",
"001020100",
"010020010",
"100000031",
"150000031",
"100000001",
"010000010",
"001040100",
"000111000"
]
let r1 = [
"000111000",
"001000100",
"010000010",
"100010001",
"150111061",
"100010001",
"010000010",
"001000100",
"000111000"
]
let r2 = [
"011111110",
"100060001",
"101000101",
"100000001",
"150000001",
"101000101",
"100000001",
"100000001",
"011111110"
]
basic.forever(function () {
    if (input.runningTime() - lastTick >= 60000) {
        lastTick = input.runningTime()
        minutes += 1
        if (minutes >= 60) {
            minutes = 0
            hours = hours % 12 + 1
        }
    }
    if (watchMode) {
        basic.showString("" + hours + ":" + (minutes < 10 ? "0" : "") + minutes)
        basic.pause(1200)
    } else {
        nx = kx + (input.acceleration(Dimension.X) < -350 ? -1 : (input.acceleration(Dimension.X) > 350 ? 1 : 0))
        ny = ky + (input.acceleration(Dimension.Y) < -350 ? -1 : (input.acceleration(Dimension.Y) > 350 ? 1 : 0))
        u = getTile(nx, ny)
        if (u == "0") {
            kx = nx
            ky = ny
        } else if (u != "1") {
            doEvent(u)
        }
        basic.clearScreen()
        b = input.runningTime() % 800 < 400
        for (let sy = 0; sy <= 4; sy++) {
            for (let sx = 0; sx <= 4; sx++) {
                if (sx == 2 && sy == 2) {
                    led.plotBrightness(sx, sy, 255)
                } else {
                    c = getTile(kx + sx - 2, ky + sy - 2)
                    if (c == "1") {
                        led.plotBrightness(sx, sy, finale ? 75 : 35)
                    } else if (c >= "2" && c <= "6") {
                        led.plotBrightness(sx, sy, b ? 150 : 85)
                    } else if (c != "0") {
                        led.plotBrightness(sx, sy, b ? 235 : 130)
                    }
                }
            }
        }
        basic.pause(450)
    }
})

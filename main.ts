sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    music.play(music.melodyPlayable(music.siren), music.PlaybackMode.LoopingInBackground)
    scene.setBackgroundImage(img`
        f f f f f f f f f f 1 f f f f f 
        f f f f f 1 1 f f 1 1 1 f f f f 
        f f f f f f 1 1 1 1 f f f f f f 
        f f f f f f f 1 1 f f f f f f f 
        f f f f f f f 1 f f f f f f f f 
        f f f f 1 f f f f f f f 1 f f f 
        f f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f f 
        f f f 1 1 f f f f f f f f 1 f f 
        f f f f f 1 1 f f f f f 1 1 f f 
        f f f f f f 1 1 1 1 1 1 1 f f f 
        f f f f f f f f f f f f 1 f f f 
        f f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f f 
        `)
    game.gameOver(false)
})
game.splash("IT'S VERITY!!!!!!", "RUN AS FAST AS YOU CAN FROM HIM!!OR U R DEAD.")
let mySprite = Render.getRenderSpriteVariable()
tiles.setCurrentTilemap(tilemap`level1`)
let mySprite2 = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . 5 5 . . . . . . . 
    . . . . . 5 5 5 5 5 5 5 . . . . 
    . . . . 5 5 5 5 5 5 5 5 5 . . . 
    . . . 5 5 5 5 5 5 5 5 5 5 5 . . 
    . . . 5 5 5 5 f 5 5 5 f 5 5 . . 
    . . 5 5 5 5 5 5 5 5 5 5 5 5 . . 
    . . 5 5 5 5 f 5 5 5 5 5 f 5 5 . 
    . . . 5 5 5 f f f 5 5 f f 5 5 . 
    . . . 5 5 5 5 5 f f f 5 5 5 5 . 
    . . . . 5 5 5 5 5 5 5 5 5 5 . . 
    . . . . . . . . . . 5 5 5 . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Enemy)
mySprite2.follow(mySprite, 10)
tiles.placeOnTile(mySprite2, tiles.getTileLocation(14, 8))

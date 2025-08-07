const canvas = document.querySelector('canvas');
const c = canvas.getContext('2d');
const score = document.querySelector('#score')
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Boundary {
  static width = 40
  static height = 40
  constructor({ position, image }) {
    this.position = position
    this.width = 40
    this.height = 40
    this.image = image

  }

  draw() {
    // c.fillStyle = 'blue'
    // c.fillRect(this.position.x, this.position.y, this.width, this.height)

    c.drawImage(this.image, this.position.x, this.position.y)

  }
}


class Player {
  constructor({ position, velocity }) {
    this.position = position
    this.velocity = velocity
    this.radius = 15
    this.radians = 0.75
    this.openRate = 0.12
    this.rotation = 0
  }

  draw() {
    c.save()
    c.translate(this.position.x, this.position.y)
    c.rotate(this.rotation)
    c.translate(-this.position.x, -this.position.y)
    c.beginPath()
    // c.arc(this.position.x, this.position.y, this.radius, 0.75, Math.PI * 2 - 0.75)
    c.arc(this.position.x, this.position.y, this.radius, this.radians, Math.PI * 2 - this.radians)
    c.lineTo(this.position.x, this.position.y)
    c.fillStyle = 'red'
    c.fill()
    c.closePath()
    c.restore()
  }

  update() {
    this.draw()
    this.position.x += this.velocity.x
    this.position.y += this.velocity.y

    if(this.radians < 0|| this.radians > 0.75){
      this.openRate = -this.openRate


    }
    this.radians += this.openRate


  }
}

class Ghost {
  static speed = 2
  constructor({ position, velocity, color = "green" }) {
    this.position = position
    this.velocity = velocity
    this.radius = 15
    this.color = color
    this.prevCollisions = []
    this.speed = 2
    this.scared = false

  }

  draw() {

    c.beginPath()
    c.arc(this.position.x, this.position.y, this.radius, 0, Math.PI * 2)
    c.fillStyle = this.scared ? "blue" : this.color
    c.fill()
    c.closePath()
  }

  update() {
    this.draw()
    this.position.x += this.velocity.x
    this.position.y += this.velocity.y
  }
}

class Pellet {
  constructor({ position }) {
    this.position = position
    this.radius = 3
  }

  draw() {

    c.beginPath()
    c.arc(this.position.x, this.position.y, this.radius, 0, Math.PI * 2)
    c.fillStyle = 'yellow'
    c.fill()
    c.closePath()
  }


}

class PowerUp {
  constructor({ position }) {
    this.position = position
    this.radius = 8
  }

  draw() {

    c.beginPath()
    c.arc(this.position.x, this.position.y, this.radius, 0, Math.PI * 2)
    c.fillStyle = 'yellow'
    c.fill()
    c.closePath()
  }


}



const player = new Player({ position: { x: Boundary.width + Boundary.width / 2, y: Boundary.height + Boundary.height / 2 }, velocity: { x: 1, y: 1 } });
const ghosts = [new Ghost({ position: { x: Boundary.width * 6 + Boundary.width / 2, y: Boundary.height + Boundary.height / 2 }, velocity: { x: Ghost.speed, y: 0 } }),
new Ghost({ position: { x: Boundary.width * 6 + Boundary.width / 2, y: Boundary.height * 3 + Boundary.height / 2 }, velocity: { x: Ghost.speed, y: 0 }, color: 'pink' }),
];

const keys = {
  ArrowUp: { pressed: false },
  ArrowDown: { pressed: false },
  ArrowLeft: { pressed: false },
  ArrowRight: { pressed: false },
}
let lastKey = ""
let scoreValue = 0

const map = [
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2],
  ['|', '.', '.', '.', '.', '.', '.', '.', '.', '.', '|'],
  ['|', '.', 'b', '.', '[', '7', ']', '.', 'b', '.', '|'],
  ['|', '.', '.', '.', '.', '_', '.', '.', '.', '.', '|'],
  ['|', '.', '[', ']', '.', '.', '.', '[', ']', '.', '|'],
  ['|', '.', '.', '.', '.', '^', '.', '.', '.', '.', '|'],
  ['|', '.', 'b', '.', '[', '+', ']', '.', 'b', '.', '|'],
  ['|', '.', '.', '.', '.', '_', '.', '.', '.', '.', '|'],
  ['|', '.', '[', ']', '.', '.', '.', '[', ']', '.', '|'],
  ['|', '.', '.', '.', '.', '^', '.', '.', '.', '.', '|'],
  ['|', '.', 'b', '.', '[', '5', ']', '.', 'b', '.', '|'],
  ['|', '.', '.', '.', '.', '.', '.', '.', '.', 'p', '|'],
  [4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3]
]

const pellets = []
const boundaries = []
const powerUps = []

// for (let i = 0; i < map.length; i++) {
//   for (let j = 0; j < map[i].length; j++) {

//     if (map[i][j] === 0) {
//       boundaries.push(new Boundary({ position: { x: j * 40, y: i * 40 } }))
//     }
//   }
// }

function createImage(src) {
  const image = new Image()
  image.src = src
  return image
}
// const image = new Image()
// image.src = "./img/pipeHorizontal.png"

map.forEach((row, indexx) => {
  row.forEach((cell, indexy) => {
    switch (cell) {
      case 0:
        boundaries.push(new Boundary({
          position: { x: Boundary.width * indexy, y: Boundary.height * indexx },
          image: createImage("./img/pipeHorizontal.png")
        })
        )
        break
      case "|":
        boundaries.push(new Boundary({
          position: { x: Boundary.width * indexy, y: Boundary.height * indexx },
          image: createImage("./img/pipeVertical.png")
        })
        )
        break
      case 1:
        boundaries.push(new Boundary({
          position: { x: Boundary.width * indexy, y: Boundary.height * indexx },
          image: createImage("./img/pipeCorner1.png")
        })
        )
        break
      case 2:
        boundaries.push(new Boundary({
          position: { x: Boundary.width * indexy, y: Boundary.height * indexx },
          image: createImage("./img/pipeCorner2.png")
        })
        )
        break
      case 3:
        boundaries.push(new Boundary({
          position: { x: Boundary.width * indexy, y: Boundary.height * indexx },
          image: createImage("./img/pipeCorner3.png")
        })
        )
        break
      case 4:
        boundaries.push(new Boundary({
          position: { x: Boundary.width * indexy, y: Boundary.height * indexx },
          image: createImage("./img/pipeCorner4.png")
        })
        )
        break
      case "b":
        boundaries.push(new Boundary({
          position: { x: Boundary.width * indexy, y: Boundary.height * indexx },
          image: createImage("./img/block.png")
        })
        )
        break

      case '[':
        boundaries.push(
          new Boundary({
            position: {
              x: Boundary.width * indexy, y: Boundary.height * indexx
            },
            image: createImage('./img/capLeft.png')
          })
        )
        break
      case ']':
        boundaries.push(
          new Boundary({
            position: {
              x: Boundary.width * indexy, y: Boundary.height * indexx
            },
            image: createImage('./img/capRight.png')
          })
        )
        break
      case '_':
        boundaries.push(
          new Boundary({
            position: {
              x: Boundary.width * indexy, y: Boundary.height * indexx
            },
            image: createImage('./img/capBottom.png')
          })
        )
        break
      case '^':
        boundaries.push(
          new Boundary({
            position: {
              x: Boundary.width * indexy, y: Boundary.height * indexx
            },
            image: createImage('./img/capTop.png')
          })
        )
        break
      case '+':
        boundaries.push(
          new Boundary({
            position: {
              x: Boundary.width * indexy, y: Boundary.height * indexx
            },
            image: createImage('./img/pipeCross.png')
          })
        )
        break
      case '5':
        boundaries.push(
          new Boundary({
            position: {
              x: Boundary.width * indexy, y: Boundary.height * indexx
            },
            color: 'green',
            image: createImage('./img/pipeConnectorTop.png')
          })
        )
        break
      case '6':
        boundaries.push(
          new Boundary({
            position: {
              x: Boundary.width * indexy, y: Boundary.height * indexx
            },
            color: 'blue',
            image: createImage('./img/pipeConnectorRight.png')
          })
        )
        break
      case '7':
        boundaries.push(
          new Boundary({
            position: {
              x: Boundary.width * indexy, y: Boundary.height * indexx
            },
            color: 'blue',
            image: createImage('./img/pipeConnectorBottom.png')
          })
        )
        break
      case '8':
        boundaries.push(
          new Boundary({
            position: {
              x: Boundary.width * indexy, y: Boundary.height * indexx
            },
            image: createImage('./img/pipeConnectorLeft.png')
          })
        )
        break
      case '.':
        pellets.push(
          new Pellet({
            position: {
              x: Boundary.width * indexy + Boundary.width / 2, y: Boundary.height * indexx + Boundary.height / 2
            },
          })
        )
        break

      case 'p':
        powerUps.push(
          new PowerUp({
            position: {
              x: Boundary.width * indexy + Boundary.width / 2, y: Boundary.height * indexx + Boundary.height / 2
            },
          })
        )
        break

    }
  })
})
// const boundaries = [
//   new Boundary({ position: { x: 0, y: 0 } }),
//   new Boundary({ position: { x: 41, y: 0 } })
// ]

// const boundary = new Boundary({position: {x: 0, y: 0}})

// boundary.draw()



window.addEventListener('keydown', (e) => {
  switch (e.key) {
    case 'ArrowUp':
      keys.ArrowUp.pressed = true
      lastKey = 'ArrowUp'
      // player.velocity.y = -5
      break
    case 'ArrowLeft':
      keys.ArrowLeft.pressed = true
      lastKey = 'ArrowLeft'
      // player.velocity.x = -5
      break
    case 'ArrowRight':
      keys.ArrowRight.pressed = true
      lastKey = 'ArrowRight'
      // player.velocity.x = 5
      break
    case 'ArrowDown':
      keys.ArrowDown.pressed = true
      lastKey = 'ArrowDown'
      // player.velocity.y = 5
      break
  }

  console.log(player.velocity)
})

window.addEventListener('keyup', (e) => {
  switch (e.key) {
    case 'ArrowUp':
      keys.ArrowUp.pressed = false
      // player.velocity.y = 0
      break
    case 'ArrowLeft':
      keys.ArrowLeft.pressed = false
      // player.velocity.x = 0
      break
    case 'ArrowRight':
      keys.ArrowRight.pressed = false
      // player.velocity.x = 0
      break
    case 'ArrowDown':
      keys.ArrowDown.pressed = false
      // player.velocity.y = 0
      break
  }

  console.log(player.velocity)
})

function circleCollidesWithRectangle({ circle, rectangle }) {
  const padding = Boundary.width / 2 - circle.radius - 1
  return (circle.position.y - circle.radius + circle.velocity.y <= rectangle.position.y + rectangle.height + padding
    && circle.position.x + circle.radius + circle.velocity.x >= rectangle.position.x - padding
    && circle.position.y + circle.radius + circle.velocity.y >= rectangle.position.y - padding
    && circle.position.x - circle.radius + circle.velocity.x <= rectangle.position.x + rectangle.width + padding)
}

let animationId
function animate() {
  animationId = requestAnimationFrame(animate)
  c.clearRect(0, 0, canvas.width, canvas.height)

  if (keys.ArrowUp.pressed && lastKey === 'ArrowUp') {
    for (let i = 0; i < boundaries.length; i++) {
      const boundary = boundaries[i]
      if (circleCollidesWithRectangle({
        circle: {
          ...player, velocity: {
            x: 0,
            y: -5
          }
        }, rectangle: boundary
      })) {
        player.velocity.y = 0
        break
      } else {
        player.velocity.y = -5
      }

    }
  } else if (keys.ArrowDown.pressed && lastKey === 'ArrowDown') {
    // player.velocity.y = 5

    for (let i = 0; i < boundaries.length; i++) {
      const boundary = boundaries[i]
      if (circleCollidesWithRectangle({
        circle: {
          ...player, velocity: {
            x: 0,
            y: 5
          }
        }, rectangle: boundary
      })) {
        player.velocity.y = 0
        break
      } else {
        player.velocity.y = 5
      }

    }
  } else if (keys.ArrowRight.pressed && lastKey === 'ArrowRight') {
    // player.velocity.x = 5
    for (let i = 0; i < boundaries.length; i++) {
      const boundary = boundaries[i]
      if (circleCollidesWithRectangle({
        circle: {
          ...player, velocity: {
            x: 5,
            y: 0
          }
        }, rectangle: boundary
      })) {
        player.velocity.x = 0
        break
      } else {
        player.velocity.x = 5
      }

    }

  }
  else if (keys.ArrowLeft.pressed && lastKey === 'ArrowLeft') {
    // player.velocity.x = -5
    for (let i = 0; i < boundaries.length; i++) {
      const boundary = boundaries[i]
      if (circleCollidesWithRectangle(
        {
          circle: {
            ...player,
            velocity: {
              x: -5,
              y: 0
            }
          }, rectangle: boundary
        })) {
        player.velocity.x = 0
        break
      } else {
        player.velocity.x = -5
      }

    }


  }
  //detect collision bte ghost and player
  for (let i = ghosts.length - 1; 0 <= i; i--) {
    const ghost = ghosts[i]
    //ghost touches player
    if (Math.hypot(player.position.x - ghost.position.x, player.position.y - ghost.position.y) < player.radius + ghost.radius) {
      if (ghost.scared) {
        ghosts.splice(i, 1)

      } else {
        cancelAnimationFrame(animationId)
        alert('Game Over')
      }


    }
  }

  //win condition
  if (pellets.length === 0) {
    cancelAnimationFrame(animationId)
    alert('You win')
  }


  //Touching the powerup
  for (let i = powerUps.length - 1; 0 <= i; i--) {
    const powerUp = powerUps[i]
    powerUp.draw()

    //player collides with powerup
    if (Math.hypot(
      player.position.x - powerUp.position.x,
      player.position.y - powerUp.position.y) < player.radius + powerUp.radius) {
      powerUps.splice(i, 1)

      // make ghost scared
      ghosts.forEach((ghost) => {
        ghost.scared = true
        console.log('scared')
        setTimeout(() => {
          ghost.scared = false
        }, 5000)
      })
    }

  }

  //Touching the pellet
  for (let i = pellets.length - 1; 0 <= i; i--) {
    const pellet = pellets[i]
    pellet.draw()

    if (Math.hypot(player.position.x - pellet.position.x, player.position.y - pellet.position.y) < player.radius + pellet.radius) {
      pellets.splice(i, 1)
      scoreValue += 10
      score.textContent = scoreValue
    }
  }
  // draw pellets

  boundaries.forEach((boundary) => {
    boundary.draw()
    // if(player.position.y - player.radius + player.velocity.y <= boundary.position.y + boundary.height
    //    && player.position.x + player.radius + player.velocity.x >= boundary.position.x
    //    && player.position.y + player.radius + player.velocity.y >= boundary.position.y
    //   && player.position.x - player.radius + player.velocity.x <= boundary.position.x + boundary.width){
    //     console.log('collision')
    //  player.velocity.x = 0
    //  player.velocity.y = 0

    // }

    if (circleCollidesWithRectangle({ circle: player, rectangle: boundary })) {
      console.log('collision')
      player.velocity.x = 0
      player.velocity.y = 0

    }
  })
  player.update()
  // player.velocity.x = 0
  // player.velocity.y = 0

  ghosts.forEach(ghost => {
    ghost.update()
    // Check if player collides with ghost
    // if (Math.hypot(player.position.x - ghost.position.x, player.position.y - ghost.position.y) < player.radius + ghost.radius && !ghost.scared) {
    //   cancelAnimationFrame(animationId)
    //   alert('Game Over')
    // }
    // Reset collisions array for each ghost
    const collisions = []
    // Loop through boundaries to check collisions
    boundaries.forEach(boundary => {

      if (!collisions.includes("right") && circleCollidesWithRectangle({
        circle: {
          ...ghost, velocity: {
            x: ghost.speed,
            y: 0
          }
        }, rectangle: boundary
      })) {
        collisions.push('right')

      }

      if (!collisions.includes("left") && circleCollidesWithRectangle({
        circle: {
          ...ghost, velocity: {
            x: -ghost.speed,
            y: 0
          }
        }, rectangle: boundary
      })) {
        collisions.push('left')

      }

      if (!collisions.includes("up") && circleCollidesWithRectangle({
        circle: {
          ...ghost, velocity: {
            x: 0,
            y: -ghost.speed
          }
        }, rectangle: boundary
      })) {
        collisions.push('up')

      }

      if (!collisions.includes("down") && circleCollidesWithRectangle({
        circle: {
          ...ghost, velocity: {
            x: 0,
            y: ghost.speed
          }
        }, rectangle: boundary
      })) {
        collisions.push('down')

      }

    })
    // Update ghost's collision record if collision changes
    if (collisions.length > ghost.prevCollisions.length)
      ghost.prevCollisions = collisions

    if (JSON.stringify(collisions) !== JSON.stringify(ghost.prevCollisions)) {

      if (ghost.velocity.x > 0) {
        ghost.prevCollisions.push('right')
      } else if (ghost.velocity.x < 0) {
        ghost.prevCollisions.push('left')
      }
      else if (ghost.velocity.y < 0) {
        ghost.prevCollisions.push('up')
      } else if (ghost.velocity.y > 0) {
        ghost.prevCollisions.push('down')
      }
      const pathways = ghost.prevCollisions.filter(collision => {
        return !collisions.includes(collision)
      })

      const direction = pathways[Math.floor(Math.random() * pathways.length)]

      switch (direction) {
        case "down":
          ghost.velocity.y = ghost.speed
          ghost.velocity.x = 0
          break
        case "up":
          ghost.velocity.y = -ghost.speed
          ghost.velocity.x = 0
          break
        case "left":
          ghost.velocity.y = 0
          ghost.velocity.x = -ghost.speed
          break
        case "right":
          ghost.velocity.y = 0
          ghost.velocity.x = ghost.speed
          break
      }

      ghost.prevCollisions = []


    }

  })

 if (player.velocity.x > 0){
    player.rotation = 0
 }else if (player.velocity.x < 0){
    player.rotation = Math.PI
 }else if (player.velocity.y > 0){
    player.rotation = Math.PI / 2
  }else if (player.velocity.y < 0){
    player.rotation = 3 * Math.PI / 2
  }

}//end of animate

animate()
// boundaries.forEach(boundary => boundary.draw())

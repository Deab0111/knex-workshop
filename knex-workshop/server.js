const express = require('express')
const app = express()

const knex = require('knex')(
  require('./knexfile').development
)

app.use(express.json())

app.get('/', (req, res) => {
  res.send('Pets API Running')
})

//*OWNER CRUD

// GET ALL OWNERS

app.get('/owners', (req, res) => {
  knex('owners')
    .then(data => {
      res.json(data)
    })
    .catch(err => {
      res.status(500).json(err)
    })
})

// GET ONE OWNER

app.get('/owners/:id', (req, res) => {
  knex('owners')
    .where('id', req.params.id)
    .first()
    .then(data => {
      res.json(data)
    })
    .catch(err => {
      res.status(500).json(err)
    })
})

// ADD OWNER

app.post('/owners', (req, res) => {
  knex('owners')
    .insert({
      name: req.body.name
    })
    .returning('*')
    .then(data => {
      res.status(201).json(data)
    })
    .catch(err => {
      res.status(500).json(err)
    })
})

// UPDATE OWNER

app.put('/owners/:id', (req, res) => {
  knex('owners')
    .where('id', req.params.id)
    .update({
      name: req.body.name
    })
    .returning('*')
    .then(data => {
      res.json(data)
    })
    .catch(err => {
      res.status(500).json(err)
    })
})

// DELETE OWNER

app.delete('/owners/:id', (req, res) => {
  knex('owners')
    .where('id', req.params.id)
    .del()
    .then(() => {
      res.json({
        message: 'Owner deleted'
      })
    })
    .catch(err => {
      res.status(500).json(err)
    })
})

//*PET CRUD

// GET ALL PETS

app.get('/pets', (req, res) => {
  knex('pets')
    .then(data => {
      res.json(data)
    })
    .catch(err => {
      res.status(500).json(err)
    })
})

// GET ONE PET

app.get('/pets/:id', (req, res) => {
  knex('pets')
    .where('id', req.params.id)
    .first()
    .then(data => {
      res.json(data)
    })
    .catch(err => {
      res.status(500).json(err)
    })
})

// ADD PET

app.post('/pets', (req, res) => {
  knex('pets')
    .insert({
      name: req.body.name,
      species: req.body.species,
      age: req.body.age,
      owner_id: req.body.owner_id
    })
    .returning('*')
    .then(data => {
      res.status(201).json(data)
    })
    .catch(err => {
      res.status(500).json(err)
    })
})

// UPDATE PET

app.put('/pets/:id', (req, res) => {
  knex('pets')
    .where('id', req.params.id)
    .update({
      name: req.body.name,
      species: req.body.species,
      age: req.body.age,
      owner_id: req.body.owner_id
    })
    .returning('*')
    .then(data => {
      res.json(data)
    })
    .catch(err => {
      res.status(500).json(err)
    })
})

// DELETE PET

app.delete('/pets/:id', (req, res) => {
  knex('pets')
    .where('id', req.params.id)
    .del()
    .then(() => {
      res.json({
        message: 'Pet deleted'
      })
    })
    .catch(err => {
      res.status(500).json(err)
    })
})

//*JOIN

app.get('/pets-with-owners', (req, res) => {
  knex('pets')
    .join(
      'owners',
      'pets.owner_id',
      'owners.id'
    )
    .select(
      'pets.name as pet_name',
      'pets.species',
      'pets.age',
      'owners.name as owner_name'
    )
    .then(data => {
      res.json(data)
    })
    .catch(err => {
      res.status(500).json(err)
    })
})


app.listen(8080, () => {
  console.log('Server running on port 8080')
})
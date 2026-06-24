/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('pets').del()
  await knex('pets').insert([
    {
      id: 1,
      name: 'Piper',
      species: 'Dog',
      age: 1,
      owner_id: 1
    },
    {
      id: 2,
      name: 'Gizmo',
      species: 'Cat',
      age: 1,
      owner_id: 1
    },
    {
      id: 3,
      name: 'Marcy',
      species: 'Cat',
      age: 4,
      owner_id: 2
    },
    {
      id: 4,
      name:'Rhetta',
      species: 'Dog',
      age: 10,
      owner_id: 3
    }
  ]);
};

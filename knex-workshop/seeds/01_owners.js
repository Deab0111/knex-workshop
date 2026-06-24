/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('pets').del()
  await knex('owners').del()

  await knex('owners').insert([
    {
      id: 1,
      name: 'Jim Joe'
    },
    {
      id: 2,
      name: 'Billy Bob'
    },
    {
      id: 3,
      name: 'Linguine'
    }
  ]);
};

const users = [
  { id: 1, name: 'Wasana' },
  { id: 2, name: 'Chethana' }
];

const getUsers = cb => cb(users);

const getUserById = (id, cb) => {
  const user = users.find(u => u.id == id);
  cb(user);
};

module.exports = { getUsers, getUserById };

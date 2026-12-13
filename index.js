require('datejs')

function combineUsers(...args) {
  const combinedObject = {
    users : []
  }
  for (const arg of args) {
    combinedObject.users.push(...arg)
  }
  combinedObject.merge_date = Date.today().toString('M/d/yyyy')
  return combinedObject
}

// const group1 = ['alice', 'bob'];
// const group2 = ['charlie', 'dana'];
// const group3 = ['eve'];

// const res = combineUsers(group1, group2, group3);

// console.log(res);

module.exports = {
  ...(typeof combineUsers !== 'undefined' && { combineUsers })
};
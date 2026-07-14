let user;

function getUserDetails(){
  fetch('https://randomuser.me/api/')
  .then((response) => {
    return response.json();
  }).then((data) => {
    user = processUserDetails(data?.results[0]);
    updateDOM();
  }).catch(error => console.error(error));
}

function processUserDetails(data){
  console.log(data);
  const name = data?.name;
  const user = {
    name: name?.title + ' ' + name?.first + ' ' + name?.last,
    email: data?.email,
    phone: data?.phone,
    location: data?.location.state + ' ' + data?.location.country,
    age: data?.dob.age,
    gender: data?.gender,
    image: data?.picture?.large
  }
  return user;
}

function updateDOM(){
  if(user?.gender === 'male'){
    document.body.style.backgroundColor = 'rgb(0, 187, 255)';
  }else{
    document.body.style.backgroundColor = 'rgb(94, 30, 124)';
  }
  document.getElementById('name').innerHTML = ` ${user.name}`;
  document.getElementById('email').innerHTML = ` ${user.email}`;
  document.getElementById('phone').innerHTML = ` ${user.phone}`;
  document.getElementById('location').innerHTML = ` ${user.location}`;
  document.getElementById('age').innerHTML = ` ${user.age}`;
  const img = document.getElementById('image');
  img.src = user.image;
  
}

const btn = document.getElementById('btn');
btn.addEventListener('click', getUserDetails);

getUserDetails();


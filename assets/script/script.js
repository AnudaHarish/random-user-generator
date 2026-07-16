let user;

function getUserDetails(){
  fetch('https://randomuser.me/api/')
  .then((response) => {
    if(response.status === 404){
      throw new Error('Request Not Found');
    }else if(response.status === 500){
      throw new Error('Server Error');
    }else if(!response.ok){
      throw new Error("Request wasn't success");
    }
    const container = document.querySelector('.container');
    if(container.classList.contains('text-red')){
      document.querySelector('.text-red').remove();
    }
    return response.json();
  }).then((data) => {
    user = processUserDetails(data?.results[0]);
    updateDOM();
  }).catch(error => {
    if (!document.querySelector(".text-red")) {
      const h2 = document.createElement("h2");
      const node = document.createTextNode("Error Occured..");
      h2.appendChild(node);
      h2.classList.add("text-red");
      document.querySelector(".container").appendChild(h2);
      console.error(error);
    }
  });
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


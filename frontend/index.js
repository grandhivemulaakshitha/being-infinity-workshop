const users = [
    {
        
        name: "John Doe",
        image: "john.png",
        gender: "Male"
    },

    {
        name: "Jane Doe",
        image: "jane.png",
        gender: "Female"
    }
    
];

var curid = 0;


// Toggle user function

function Toggleuser() {

    if (curid == 0) {
        curid = 1;
    }
    else {
        curid = 0;
    }

    const userName = document.getElementById("name");
    userName.innerText = users[curid].name;

    const userImage = document.getElementById("image");
    userImage.src = users[curid].image;

    const userGender = document.getElementById("gender");
    userGender.innerText = users[curid].gender;

}


// Random user function

function Randomuser() {

    fetch("https://randomuser.me/api")

        .then(function(res) {
            return res.json();
        })

        .then(function(data) {

            const randomUser = data.results[0];

            const userName = document.getElementById("name");

            userName.innerText =
                randomUser.name.first + " " + randomUser.name.last;


            const userGender = document.getElementById("gender");

            userGender.innerText = randomUser.gender;


            const userImage = document.getElementById("image");

            userImage.src = randomUser.picture.large;

        })

        .catch(function(error) {
            console.log("Error fetching user:", error);
        });

}
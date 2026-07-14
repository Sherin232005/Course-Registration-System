const BASE_URL = "http://localhost:8080/api";

/* ===========================
   REGISTER
=========================== */

function registerUser() {
  const user = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value,
  };

  fetch(BASE_URL + "/users/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  })
    .then((response) => response.json())
    .then((data) => {
      alert("Registration Successful!");
      window.location.href = "login.html";
    })
    .catch((error) => {
      console.log(error);
      alert("Registration Failed!");
    });
}

/* ===========================
   LOGIN
=========================== */

function loginUser() {
  const login = {
    email: document.getElementById("loginEmail").value,
    password: document.getElementById("loginPassword").value,
  };

  fetch(BASE_URL + "/users/login", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(login),
  })
    .then((response) => response.json())

    .then((user) => {
      if (user.role === "ADMIN") {
        window.location.href = "admin.html";
      } else if (user.role === "STUDENT") {
        localStorage.setItem("studentId", user.id);

        localStorage.setItem("studentName", user.name);

        window.location.href = "student.html";
      } else {
        alert("Invalid Login");
      }
    })

    .catch((error) => {
      console.log(error);

      alert("Login Failed");
    });
}

/* ===========================
   ADD COURSE
=========================== */

function addCourse() {
  const course = {
    courseName: document.getElementById("courseName").value,

    courseCode: document.getElementById("courseCode").value,

    department: document.getElementById("department").value,

    credits: document.getElementById("credits").value,
  };

  fetch(BASE_URL + "/courses", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(course),
  })
    .then((response) => response.json())

    .then((data) => {
      alert("Course Added Successfully");

      clearCourseFields();

      loadCourses();
    });
}

/* ===========================
   VIEW COURSES
=========================== */

function loadCourses() {
  fetch(BASE_URL + "/courses")
    .then((response) => response.json())

    .then((courses) => {
      let rows = "";

      courses.forEach((course) => {
        rows += `

            <tr>

                <td>${course.id}</td>

                <td>${course.courseName}</td>

                <td>${course.courseCode}</td>

                <td>${course.department}</td>

                <td>${course.credits}</td>

                <td>

                    <button class="btn btn-warning btn-sm"
                    onclick="editCourse(${course.id},
                    '${course.courseName}',
                    '${course.courseCode}',
                    '${course.department}',
                    ${course.credits})">

                    Edit

                    </button>

                    <button class="btn btn-danger btn-sm"
                    onclick="deleteCourse(${course.id})">

                    Delete

                    </button>

                </td>

            </tr>

            `;
      });

      const table = document.getElementById("courseTable");

      if (table) {
        table.innerHTML = rows;
      }
    });
}

/* ===========================
   DELETE COURSE
=========================== */

function deleteCourse(id) {
  if (!confirm("Delete this course?")) {
    return;
  }

  fetch(BASE_URL + "/courses/" + id, {
    method: "DELETE",
  }).then(() => {
    alert("Course Deleted");

    loadCourses();
  });
}

/* ===========================
   EDIT COURSE
=========================== */

function editCourse(id, name, code, department, credits) {
  document.getElementById("courseName").value = name;
  document.getElementById("courseCode").value = code;
  document.getElementById("department").value = department;
  document.getElementById("credits").value = credits;

  const button = document.getElementById("courseButton");

  button.innerText = "Update Course";

  button.onclick = function () {
    updateCourse(id);
  };
}

/* ===========================
   UPDATE COURSE
=========================== */

function updateCourse(id) {
  const course = {
    courseName: document.getElementById("courseName").value,

    courseCode: document.getElementById("courseCode").value,

    department: document.getElementById("department").value,

    credits: document.getElementById("credits").value,
  };

  fetch(BASE_URL + "/courses/" + id, {
    method: "PUT",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(course),
  })
    .then((response) => response.json())

    .then((data) => {
      alert("Course Updated Successfully");

      clearCourseFields();

      document.getElementById("courseButton").innerText = "Add Course";

      document.getElementById("courseButton").onclick = addCourse;

      loadCourses();
    });
}

/* ===========================
   VIEW REGISTRATIONS
=========================== */

function loadRegistrations() {
  fetch(BASE_URL + "/registrations")
    .then((response) => response.json())

    .then((registrations) => {
      let rows = "";

      registrations.forEach((reg) => {
        rows += `
<tr>

    <td>${reg.student.name}</td>

    <td>${reg.student.email}</td>

    <td>${reg.course.courseName}</td>

    <td>${reg.course.courseCode}</td>

    <td>${reg.semester}</td>

    <td>${reg.registrationDate}</td>

</tr>
`;
      });

      const table = document.getElementById("registrationTable");

      if (table) {
        table.innerHTML = rows;
      }
    });
}

/* ===========================
   CLEAR FORM
=========================== */

function clearCourseFields() {
  document.getElementById("courseName").value = "";
  document.getElementById("courseCode").value = "";
  document.getElementById("department").value = "";
  document.getElementById("credits").value = "";
}

/* ===========================
   AUTO LOAD
=========================== */

window.onload = function () {
  if (document.getElementById("courseTable")) {
    loadCourses();
  }
};
/* ===========================
   STUDENT VIEW COURSES
=========================== */

function loadStudentCourses() {
  fetch(BASE_URL + "/courses")
    .then((response) => response.json())

    .then((courses) => {
      let rows = "";

      courses.forEach((course) => {
        rows += `

            <tr>

                <td>${course.id}</td>

                <td>${course.courseName}</td>

                <td>${course.courseCode}</td>

                <td>${course.department}</td>

                <td>${course.credits}</td>

                <td>

                    <input
                    type="number"
                    id="semester${course.id}"
                    class="form-control"
                    min="1"
                    max="8">

                </td>

                <td>

                    <button
                    class="btn btn-success"
                    onclick="registerCourse(${course.id})">

                    Register

                    </button>

                </td>

            </tr>

            `;
      });

      document.getElementById("studentCourseTable").innerHTML = rows;
    });
}

/* ===========================
   REGISTER COURSE
=========================== */

function registerCourse(courseId) {

    const semester = document.getElementById("semester" + courseId).value;

    const studentId = localStorage.getItem("studentId");

    const registration = {

        student: {
            id: studentId
        },

        course: {
            id: courseId
        },

        semester: semester

    };

    fetch(BASE_URL + "/registrations", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(registration)

    })

    .then(response => {

        if (!response.ok) {
            throw new Error("Already Registered");
        }

        return response.json();

    })

    .then(data => {

        alert("Course Registered Successfully");

        loadRegisteredCourseCount();

        loadMyCourses();

    })

    .catch(error => {

        alert(error.message);

    });

}
function loadDashboard() {
  const name = localStorage.getItem("studentName");

  document.getElementById("welcomeText").innerHTML = "Welcome, " + name + " 👋";
}
function loadTotalCourses() {
  fetch(BASE_URL + "/courses")
    .then((response) => response.json())

    .then((courses) => {
      document.getElementById("totalCourses").innerHTML = courses.length;
    })

    .catch((error) => {
      console.log(error);
    });
}
function loadRegisteredCourseCount() {
  const studentId = localStorage.getItem("studentId");

  fetch(BASE_URL + "/registrations/student/" + studentId)
    .then((response) => response.json())

    .then((registrations) => {
      document.getElementById("registeredCourses").innerHTML =
        registrations.length;
    })

    .catch((error) => {
      console.log(error);
    });
}
function unregisterCourse(registrationId) {
  if (confirm("Are you sure you want to unregister from this course?")) {
    fetch(BASE_URL + "/registrations/" + registrationId, {
      method: "DELETE",
    })
      .then((response) => response.text())

      .then((message) => {
        alert(message);

        loadMyCourses();

        loadRegisteredCourseCount();
      })

      .catch((error) => {
        console.log(error);
      });
  }
}
function loadMyCourses() {
  const studentId = localStorage.getItem("studentId");

  fetch(BASE_URL + "/registrations/student/" + studentId)
    .then((response) => response.json())

    .then((registrations) => {
      let rows = "";

      registrations.forEach((reg) => {
        rows += `

            <tr>

                <td>${reg.course.courseName}</td>

                <td>${reg.course.courseCode}</td>

                <td>${reg.semester}</td>

                <td>${reg.registrationDate}</td>

                <td>

                    <button class="btn btn-danger btn-sm"
                    onclick="unregisterCourse(${reg.id})">

                    Unregister

                    </button>

                </td>

            </tr>

            `;
      });

      document.getElementById("myCourseTable").innerHTML = rows;
    })

    .catch((error) => {
      console.log(error);
    });
}
function loadAdminTotalCourses() {
  fetch(BASE_URL + "/courses")
    .then((response) => response.json())

    .then((courses) => {
      document.getElementById("adminTotalCourses").innerHTML = courses.length;
    });
}
function loadAdminTotalRegistrations() {
  fetch(BASE_URL + "/registrations")
    .then((response) => response.json())

    .then((registrations) => {
      document.getElementById("adminTotalRegistrations").innerHTML =
        registrations.length;
    });
}

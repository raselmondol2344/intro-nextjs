const teachersData = [
  { id: 1, name: "Md. Rahman", department: "Civil Technology", education: "BSc in Civil Engineering", age: 45, gender: "Male" },
  { id: 2, name: "Sabbir Ahmed", department: "Computer Science & Technology", education: "MSc in CSE", age: 38, gender: "Male" },
  { id: 3, name: "Engr. Hasan Ali", department: "Electrical Technology", education: "BSc in Electrical Engineering", age: 42, gender: "Male" },
  { id: 4, name: "Farhana Yasmin", department: "Electronics Technology", education: "MSc in EEE", age: 36, gender: "Female" },
  { id: 5, name: "Shahidul Islam", department: "Mechanical Technology", education: "BSc in Mechanical Engineering", age: 44, gender: "Male" },
  { id: 6, name: "Kamal Hossain", department: "Power Technology", education: "BSc in Power Engineering", age: 40, gender: "Male" },
  { id: 7, name: "Dr. Tanvir Hossain", department: "Electromedical Technology", education: "MBBS + Biomedical Engineering", age: 48, gender: "Male" },

  { id: 8, name: "Aminul Islam", department: "Civil Technology", education: "Diploma in Civil Engineering", age: 39, gender: "Male" },
  { id: 9, name: "Nusrat Jahan", department: "Computer Science & Technology", education: "BSc in Software Engineering", age: 32, gender: "Female" },
  { id: 10, name: "Imran Hossain", department: "Electrical Technology", education: "MSc in Electrical Engineering", age: 41, gender: "Male" },
  { id: 11, name: "Tania Akter", department: "Electronics Technology", education: "BSc in Electronics", age: 33, gender: "Female" },
  { id: 12, name: "Arif Hossain", department: "Mechanical Technology", education: "MSc in Mechanical Engineering", age: 43, gender: "Male" },
  { id: 13, name: "Mehedi Hasan", department: "Power Technology", education: "BSc in Power Systems", age: 37, gender: "Male" },
  { id: 14, name: "Sonia Akter", department: "Electromedical Technology", education: "Biomedical Engineering", age: 35, gender: "Female" },

  { id: 15, name: "Rafiqul Islam", department: "Civil Technology", education: "BSc in Civil Engineering", age: 46, gender: "Male" },
  { id: 16, name: "Habibur Rahman", department: "Computer Science & Technology", education: "MSc in AI & ML", age: 34, gender: "Male" },
  { id: 17, name: "Nadira Khan", department: "Electrical Technology", education: "BSc in Electrical Engineering", age: 31, gender: "Female" },
  { id: 18, name: "Masud Rana", department: "Electronics Technology", education: "MSc in Electronics", age: 39, gender: "Male" },
  { id: 19, name: "Jannat Ara", department: "Mechanical Technology", education: "BSc in Mechanical Engineering", age: 36, gender: "Female" },
  { id: 20, name: "Sohel Rana", department: "Power Technology", education: "BSc in Energy Engineering", age: 42, gender: "Male" },

  { id: 21, name: "Rakib Hossain", department: "Electromedical Technology", education: "Biomedical Diploma", age: 33, gender: "Male" },
  { id: 22, name: "Shakil Ahmed", department: "Civil Technology", education: "MSc in Structural Engineering", age: 44, gender: "Male" },
  { id: 23, name: "Mim Akter", department: "Computer Science & Technology", education: "BSc in CSE", age: 29, gender: "Female" },
  { id: 24, name: "Tanvir Ahmed", department: "Electrical Technology", education: "MSc in Power Systems", age: 40, gender: "Male" },
  { id: 25, name: "Hasan Mahmud", department: "Electronics Technology", education: "BSc in Electronics Engineering", age: 38, gender: "Male" },

  { id: 26, name: "Ruma Akter", department: "Mechanical Technology", education: "MSc in Mechanical Design", age: 37, gender: "Female" },
  { id: 27, name: "Kamrul Hasan", department: "Power Technology", education: "BSc in Electrical Power", age: 41, gender: "Male" },
  { id: 28, name: "Liton Mia", department: "Electromedical Technology", education: "Diploma in Biomedical Tech", age: 34, gender: "Male" },
  { id: 29, name: "Nizam Uddin", department: "Civil Technology", education: "BSc in Civil Engineering", age: 45, gender: "Male" },
  { id: 30, name: "Shah Alam", department: "Computer Science & Technology", education: "MSc in Data Science", age: 36, gender: "Male" },

  { id: 31, name: "Moshiur Rahman", department: "Electrical Technology", education: "BSc in Electrical Engineering", age: 39, gender: "Male" },
  { id: 32, name: "Rubel Hossain", department: "Electronics Technology", education: "MSc in Embedded Systems", age: 37, gender: "Male" },
  { id: 33, name: "Sadia Islam", department: "Mechanical Technology", education: "BSc in Mechanical Engineering", age: 32, gender: "Female" },
  { id: 34, name: "Al Amin", department: "Power Technology", education: "MSc in Energy Systems", age: 43, gender: "Male" },
  { id: 35, name: "Fahim Ahmed", department: "Electromedical Technology", education: "Biomedical Engineering", age: 35, gender: "Male" },

  { id: 36, name: "Nazmul Hasan", department: "Civil Technology", education: "BSc in Civil Engineering", age: 41, gender: "Male" },
  { id: 37, name: "Jubayer Hossain", department: "Computer Science & Technology", education: "BSc in Software Engineering", age: 30, gender: "Male" },
  { id: 38, name: "Sharmin Akter", department: "Electrical Technology", education: "MSc in Electrical Engineering", age: 33, gender: "Female" },
  { id: 39, name: "Anisur Rahman", department: "Electronics Technology", education: "BSc in Electronics", age: 40, gender: "Male" },
  { id: 40, name: "Delowar Hossain", department: "Mechanical Technology", education: "MSc in Industrial Engineering", age: 44, gender: "Male" },

  { id: 41, name: "Mahbub Alam", department: "Power Technology", education: "BSc in Power Engineering", age: 42, gender: "Male" },
  { id: 42, name: "Sakib Hasan", department: "Electromedical Technology", education: "Diploma in Biomedical Engineering", age: 31, gender: "Male" },
  { id: 43, name: "Riaz Uddin", department: "Civil Technology", education: "MSc in Structural Design", age: 46, gender: "Male" },
  { id: 44, name: "Tuhin Ahmed", department: "Computer Science & Technology", education: "BSc in AI Engineering", age: 29, gender: "Male" },
  { id: 45, name: "Pavel Hossain", department: "Electrical Technology", education: "BSc in Electrical Engineering", age: 38, gender: "Male" },

  { id: 46, name: "Sumaiya Akter", department: "Electronics Technology", education: "MSc in Electronics", age: 34, gender: "Female" },
  { id: 47, name: "Nayem Islam", department: "Mechanical Technology", education: "BSc in Mechanical Engineering", age: 37, gender: "Male" },
  { id: 48, name: "Saiful Islam", department: "Power Technology", education: "MSc in Power Systems", age: 45, gender: "Male" },
  { id: 49, name: "Maruf Hossain", department: "Electromedical Technology", education: "Biomedical Engineering", age: 36, gender: "Male" },
  { id: 50, name: "Rakibul Islam", department: "Civil Technology", education: "BSc in Civil Engineering", age: 40, gender: "Male" }
];





const teacherpage = () => {
    return (
        <div className=" mt-10 grid md:grid-cols-2 lg:grid-cols-3 container m-0 mx-auto gap-5 ">
            {
                teachersData.map (tData=> <div key={tData.id} className="card card-border bg-base-100 w-96">
  <div className="card-body text-center items-center">
    <h2 className="card-title  flex justify-center ">{tData.name}</h2>
    <p>Dept : {tData.department}</p>
    <p>education : {tData.education}</p>
    <p>age : {tData.age}</p>
    <p>gender : {tData.gender}</p>
    
  </div>
</div>)
            }
            
        </div>
    );
};

export default teacherpage;
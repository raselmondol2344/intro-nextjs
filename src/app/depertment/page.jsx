import Link from "next/link";

const departmentdata = [
  {
    id: 1,
    deptName: "Civil Technology",
    studentsAvailable: 320,
    totalSeat: 400,
    departmentHead: "Md. Rahman",
    image: "/departments/civil.jpg",
    history: "Civil Technology started with the aim of developing skilled engineers in construction, infrastructure, and urban development.",
    vision: "To produce world-class civil engineers capable of building sustainable infrastructure for the future."
  },
  {
    id: 2,
    deptName: "Computer Science & Technology",
    studentsAvailable: 280,
    totalSeat: 350,
    departmentHead: "Sabbir Ahmed",
    image: "/departments/computer.jpg",
    history: "Established to meet the growing demand of IT professionals in Bangladesh and global tech industry.",
    vision: "To become a leading department producing skilled software engineers and IT experts."
  },
  {
    id: 3,
    deptName: "Electrical Technology",
    studentsAvailable: 300,
    totalSeat: 380,
    departmentHead: "Engr. Hasan Ali",
    image: "/departments/electrical.jpg",
    history: "Electrical Technology focuses on power generation, transmission, and electrical system design.",
    vision: "To create highly skilled electrical engineers for national power development."
  },
  {
    id: 4,
    deptName: "Electronics Technology",
    studentsAvailable: 260,
    totalSeat: 320,
    departmentHead: "Farhana Yasmin",
    image: "/departments/electronics.jpg",
    history: "Electronics Technology focuses on circuits, communication systems, and embedded systems.",
    vision: "To produce experts in modern electronics and communication technology."
  },
  {
    id: 5,
    deptName: "Mechanical Technology",
    studentsAvailable: 290,
    totalSeat: 360,
    departmentHead: "Shahidul Islam",
    image: "/departments/mechanical.jpg",
    history: "Mechanical Technology deals with machine design, manufacturing, and industrial systems.",
    vision: "To build innovative mechanical engineers for industrial development."
  },
  {
    id: 6,
    deptName: "Power Technology",
    studentsAvailable: 200,
    totalSeat: 250,
    departmentHead: "Engr. Kamal Hossain",
    image: "/departments/power.jpg",
    history: "Power Technology focuses on energy generation, power plants, and renewable energy systems.",
    vision: "To ensure sustainable energy solutions for the future generation."
  },
  {
    id: 7,
    deptName: "Electromedical Technology",
    studentsAvailable: 180,
    totalSeat: 220,
    departmentHead: "Dr. Tanvir Hossain",
    image: "/departments/electromedical.jpg",
    history: "Electromedical Technology combines engineering and medical science for healthcare equipment.",
    vision: "To improve healthcare technology through advanced biomedical engineering."
  }
];




const depertmentpage = () => {

    return (
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 container m-0 mx-auto gap-4">
           
            {
                departmentdata.map(data=> <div key={data.id} className="card bg-base-100 w-96 shadow-sm">
                <div className="card-body items-center text-center">
                    <h2 className="card-title"> {data.deptName}</h2>
                    <h4> Head of Dept : {data.departmentHead}</h4>
                     <p>TotalSeat : {data.totalSeat}</p>
                     <p>Student: {data.studentsAvailable}</p>
                    <div className="card-actions">
                    <Link href= {`/departmentdata/${data.id}`}>Details</Link>
                    </div>
                </div>
                </div>)
            }
            
        </div>
    );
};

export default depertmentpage;
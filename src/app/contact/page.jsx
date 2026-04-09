const contactData = [
  {
    id: 1,
    name: "Rangpur Polytechnic Office",
    location: "Jummapara, Rangpur, Bangladesh",
    email: "info@rangpurpoly.edu.bd",
    phone: "+8801712345678",
    whatsapp: "+8801712345678"
  },
  {
    id: 2,
    name: "Admission Help Desk",
    location: "Jummapara, Rangpur, Bangladesh",
    email: "admission@rangpurpoly.edu.bd",
    phone: "+8801812345678",
    whatsapp: "+8801812345678"
  },
  {
    id: 3,
    name: "Student Support Center",
    location: "Jummapara, Rangpur, Bangladesh",
    email: "support@rangpurpoly.edu.bd",
    phone: "+8801912345678",
    whatsapp: "+8801912345678"
  },
  {
    id: 4,
    name: "IT & Computer Lab Office",
    location: "Jummapara, Rangpur, Bangladesh",
    email: "it@rangpurpoly.edu.bd",
    phone: "+8801612345678",
    whatsapp: "+8801612345678"
  },
  {
    id: 5,
    name: "Principal Office",
    location: "Jummapara, Rangpur, Bangladesh",
    email: "principal@rangpurpoly.edu.bd",
    phone: "+8801512345678",
    whatsapp: "+8801512345678"
  }
];



const contactpage = () => {
    return (
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 container m-0 mx-auto gap-5">
            {
                contactData.map (cdata=> <div key={cdata.id} className="card card-border bg-base-100 w-96">
                <div className="card-body">
                    <h2 className="card-title">{cdata.name}</h2>
                    <p>{cdata.location}</p>
                    <p>{cdata.phone}</p>
                    <p>{cdata.whatsapp}</p>
                    <p>{cdata.email}</p>
                    <div className="card-actions justify-end">
                    </div>
                </div>
                </div>)
            }
            
            
        </div>
    );
};

export default contactpage;
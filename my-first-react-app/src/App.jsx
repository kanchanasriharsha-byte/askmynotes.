import Employee from "./Employee";

function App() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Employee Profile Cards</h1>

      <Employee
        name="Ramesh"
        id="EMP101"
        department="IT"
        designation="Software Engineer"
        salary="50000"
      />

      <Employee
        name="Kavya"
        id="EMP102"
        department="HR"
        designation="HR Manager"
        salary="45000"
      />

      <Employee
        name="Rahul"
        id="EMP103"
        department="Finance"
        designation="Accountant"
        salary="48000"
      />

      <Employee
        name="Priya"
        id="EMP104"
        department="Marketing"
        designation="Marketing Executive"
        salary="52000"
      />
    </div>
  );
}

export default App;
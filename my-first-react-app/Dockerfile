async function calculate(){

    // TODO 1: Call POST http://localhost:8000/calculate using fetch()

    const response = await fetch("http://localhost:8000/calculate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: name,
        marks: Number(marks)
      })
    });

    // TODO 2: Convert the response into JSON

    const data = await response.json();

    // TODO 3: Store the response using setStudent()

    setStudent(data);
}
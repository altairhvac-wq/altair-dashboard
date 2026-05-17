const API_URL = "YOUR_SCRIPT_URL";

async function loadJobs() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    const container = document.getElementById("jobs");
    container.innerHTML = "";

    data.forEach(job => {
      const div = document.createElement("div");

      div.style.border = "1px solid #ccc";
      div.style.padding = "10px";
      div.style.margin = "10px";

      div.innerHTML = `
        <strong>Customer:</strong> ${job.customer}<br>
        <strong>Status:</strong> ${job.status}<br>
        <strong>Job ID:</strong> ${job.jobId}<br>
        <strong>Revenue:</strong> $${job.revenue}
      `;

      container.appendChild(div);
    });

  } catch (err) {
    console.error("Error loading jobs:", err);
  }
}

loadJobs();
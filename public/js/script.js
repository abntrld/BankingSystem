$(document).ready(function () {

  // Load branches on page load
  loadBranches();

  // Add Branch
  $("#add").click(function () {
    const branch = {
      name: $("#name").val(),
      city: $("#city").val(),
      address: $("#address").val(),
      phone: $("#phone").val()
    };

    if (!branch.name || !branch.city || !branch.address || !branch.phone) {
      alert("Please fill all fields");
      return;
    }

    $.ajax({
      url: "/items",
      type: "POST",
      contentType: "application/json",
      data: JSON.stringify(branch),
      success: function () {
        clearInputs();
        loadBranches();
      },
      error: function (err) {
        console.error(err);
        alert("Error adding branch");
      }
    });
  });

  // Load Branches
  function loadBranches() {
    $.get("/items", function (data) {
      $("#table-body").empty();
      data.forEach(b => {
        $("#table-body").append(`
          <tr>
            <td>${b.id}</td>
            <td>${b.name}</td>
            <td>${b.city}</td>
            <td>${b.address}</td>
            <td>${b.phone}</td>
            <td>
              <button class="action-btn edit-btn" onclick="editBranch(${b.id})">Edit</button>
              <button class="action-btn delete-btn" onclick="deleteBranch(${b.id})">Delete</button>
            </td>
          </tr>
        `);
      });
    });
  }

  // Edit Branch
  window.editBranch = function (id) {
    $.get(`/items/${id}`, function (b) {
      $("#id").val(b.id).prop("disabled", true);
      $("#name").val(b.name);
      $("#city").val(b.city);
      $("#address").val(b.address);
      $("#phone").val(b.phone);

      $("#add").hide();
      $("#save").show().off("click").click(function () {
        const updatedBranch = {
          name: $("#name").val(),
          city: $("#city").val(),
          address: $("#address").val(),
          phone: $("#phone").val()
        };

        $.ajax({
          url: `/items/${id}`,
          type: "PUT",
          contentType: "application/json",
          data: JSON.stringify(updatedBranch),
          success: function () {
            clearInputs();
            loadBranches();
            $("#add").show();
            $("#save").hide();
          },
          error: function (err) {
            console.error(err);
            alert("Error updating branch");
          }
        });
      });
    });
  };

  // Delete Branch
  window.deleteBranch = function (id) {
    if (confirm("Are you sure you want to delete this branch?")) {
      $.ajax({
        url: `/items/${id}`,
        type: "DELETE",
        success: function () {
          loadBranches();
        },
        error: function (err) {
          console.error(err);
          alert("Error deleting branch");
        }
      });
    }
  };

  // Clear input fields
  function clearInputs() {
    $("#id").val("").prop("disabled", false);
    $("#name").val("");
    $("#city").val("");
    $("#address").val("");
    $("#phone").val("");
  }

});

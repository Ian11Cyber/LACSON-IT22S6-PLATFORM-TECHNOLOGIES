function show(place) {
    var message = "";

    if (place == "office") {
        message = "The office is where people work.";
    } 
    else if (place == "park") {
        message = "The park is a place to relax and play.";
    } 
    else if (place == "house") {
        message = "The house is where people live.";
    } 
    else if (place == "school") {
        message = "The school is where students study.";
    } 
    else if (place == "mall") {
        message = "The mall is where people shop and eat.";
    }

    document.getElementById("output").innerHTML = "<h2>" + message + "</h2>";
}

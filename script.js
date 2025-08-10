

function validate(){

        
    const date = document.getElementById('Date').value

    const format = document.getElementById('Format').value

    let validationResultId = document.getElementById('validation-result-id')
    console.log("Inside Validate Function")

    console.log("date: "+date)
    console.log("format: "+format)

    if(date === null || date === "" || format === "" || format === null){
        validationResultId.innerText = "Please provide valid Date and Format to proceed with validation."
        validationResultId.style.color = "red";
        return;
    }

    let valid = checkValidation(format, date)

    if(valid){
        validationResultId.innerText = "Date "+date+" is valid for the format "+format;
        validationResultId.style.color = "green";
    }else{
        validationResultId.innerText = "Date "+date+" is not valid for the format "+format;
        validationResultId.style.color = "red";
    }

}

function checkValidation(format, date){
    console.log("Inside checkValidation")
    let isValid = true;

    let delimiter = format.includes('-') ? '-' :
                    format.includes('/') ? '/' :
                    format.includes('.') ? '.' : false;
    console.log("delimiter: "+delimiter)

    if(!delimiter || !date.includes(delimiter)){
        isValid = false;
        return isValid;
    }

    let dateParts = date.split(delimiter)
    let formatParts = format.split(delimiter)

    if(dateParts.length !== 3 || formatParts.length !== 3){
        isValid = false;
        return isValid;
    }

    let month = parseInt(dateParts[formatParts.indexOf("M")], 10);
    let day = parseInt(dateParts[formatParts.indexOf("D")], 10);
    let year = dateParts[formatParts.indexOf("Y")];

    if (year.length === 2) {
        let yrNum = parseInt(year, 10);
        year = yrNum < 50 ? 2000 + yrNum : 1900 + yrNum;
    } else if (year.length === 4) {
        year = parseInt(year, 10);
    } else {
        isValid = false;
    }

    if (month < 1 || month > 12) isValid = false;

    let daysInMonth = new Date(year, month, 0).getDate();
    if (day < 1 || day > daysInMonth) isValid = false;


    return isValid;
}
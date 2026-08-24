const fs = require("fs");

const fileName = "test.txt";


fs.writeFile(fileName, "Hello Node.js", (err) => {
    if (err) {
        console.log("Error creating file");
        return;
    }

    console.log("File Created");

    
    fs.readFile(fileName, "utf8", (err, data) => {
        if (err) {
            console.log("Error reading file");
            return;
        }

        console.log("File Content:", data);

    
        fs.appendFile(fileName, "\nLearning FS Module", (err) => {
            if (err) {
                console.log("Error updating file");
                return;
            }

            console.log("File Updated");

            
            fs.unlink(fileName, (err) => {
                if (err) {
                    console.log("Error deleting file");
                    return;
                }

                console.log("File Deleted");
            });
        });
    });
});
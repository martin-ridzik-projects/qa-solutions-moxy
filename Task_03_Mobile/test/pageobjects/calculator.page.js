const Page = require('./page');

class CalculatorPage extends Page {
    // Definícia tlačidla podľa toho, čo sme našli v view.xml
    get btnTwo() {
        return $('//android.widget.TextView[@resource-id="org.fossify.math:id/btn_2"]');
    }
}

module.exports = new CalculatorPage();
import java.awt.*;
import java.awt.event.*;

public class BasicAWT extends Frame implements WindowListener {
    
    public BasicAWT() {
        // 1. Setting up the Frame
        setTitle("AWT Controls Demo");
        setSize(400, 150);
        setLayout(new FlowLayout()); // Arranges components in a row

        // 2. Creating the Controls
        Label myLabel = new Label("This is a Label:");
        TextField myTextField = new TextField("Type here...", 20);
        Button myButton = new Button("Clickable Button");

        // 3. Adding Controls to the Frame
        add(myLabel);
        add(myTextField);
        add(myButton);

        
    }

    public void setup() {
        addWindowListener(this); // Registering after constructor call
        setVisible(true);
    }

    // Implementing required methods...
    public void windowClosing(WindowEvent e) { System.exit(0); }
    public void windowOpened(WindowEvent e) {}
    public void windowClosed(WindowEvent e) {}
    public void windowIconified(WindowEvent e) {}
    public void windowDeiconified(WindowEvent e) {}
    public void windowActivated(WindowEvent e) {}
    public void windowDeactivated(WindowEvent e) {}

    public static void main(String[] args) {
        BasicAWT obj = new BasicAWT();
        obj.setup(); // Calling setup after the object is fully born
    }
}

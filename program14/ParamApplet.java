package program14;

import java.applet.Applet;
import java.awt.Graphics;

public class ParamApplet extends Applet {
    String name;
    String message;

    // init() runs once when the applet is loaded
    public void init() {
        // Fetching values defined in the HTML/Applet tag
        name = getParameter("studentName");
        message = getParameter("greeting");

        if (name == null) name = "Guest";
        if (message == null) message = "Welcome!";
    }

    public void paint(Graphics g) {
        g.drawString(message + " " + name, 50, 50);
    }
}
import java.applet.Applet;
import java.awt.Graphics;

/* 
<applet code="HelloWorldApplet" width="300" height="100">
</applet>
*/

public class HelloWorldApplet extends Applet {
    public void paint(Graphics g) {
        // drawString(content, x-coordinate, y-coordinate)
        g.drawString("Hello, World!", 50, 50);
    }
}
//Abstract Base class
abstract class Shape{
   //abstract Method
   abstract void draw();
}
//derived class Circle 
class Circle extends Shape{
    //implementing draw() method
    // @Override
    void draw(){
        System.out.println("Drawing a circle");
    }
}
//derived class Square
class Square extends Shape{
    //implementing draw() method
    @Override
    void draw(){
        System.out.println("Drawing a square");
    }
}
//Main class
public class AbstractClassDemo {

    public static void main(String[] args){
        //Creating Objects
        //Using Shape reference (Polymorphism)
        Shape obj1= new Circle();
        Shape obj2= new Square();

        //calling draw() methods
        obj1.draw();
        obj2.draw();
}
}

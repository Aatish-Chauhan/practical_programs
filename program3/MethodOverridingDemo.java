// Base Class
class Animal{
    //Method to be overridden
    void sound(){
        System.out.println("Animal makes a sound");
    }
}
// Derived Class 
class Dog extends Animal{
    //Overriding the sound() method 
    @Override 
    void sound(){
        System.out.println("Dog barks");
    }
}
//Main Class 
public class MethodOverridingDemo{
public static void main(String args[]){
    //create object of base class
    Animal a= new Animal();
    a.sound();

    //Create object of derived class
    Dog d= new Dog();
    d.sound();

    //Using base class reference for derived class object 
    Animal ref= new Dog();
    ref.sound();  //calls Dog's version due to overriding 
}
}
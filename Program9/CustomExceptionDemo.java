//Custom Exception Class
class MyException extends Exception{
    public MyException(String message){
        super(message); //pass the message to Exception class
    }
}

public class CustomExceptionDemo {
    //Method that can throw custom Exception
    static void checkNumber(int num) throws MyException{
        if(num<0){
            throw new MyException("Number cannot be negative");
        } else{
            System.out.println("Number is valid: "+ num);
        }
    }
    public static void main(String[] args){
        try{
            checkNumber(10); //Valid number
            checkNumber(-5);     // will throw exception
        } catch(MyException e){
            System.out.println("Custom Exception caught: "+e.getMessage());
        } finally{
            System.out.println("Program execution completed");
        }
    }
}

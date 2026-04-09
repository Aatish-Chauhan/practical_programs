
public class MultiExceptionDemo {
    public static void main(String[] args){
        try {
            //Code that may cause Exception 
            int a =10,b=0;
            int result= a/b; //ArithmeticException
            
            int[] array= new int[3];
            array[5]= 51;  //ArrayIndexOutOfBoundsException

            String str = null;
            System.out.println(str.length()); //NullPointerException
        } catch (ArrayIndexOutOfBoundsException e) 
        {
            System.out.println("Array related error");
        } catch (ArithmeticException e)
        {
            System.out.println("Math error");
        } catch(NullPointerException e){
            System.out.println("Error. Null Reference encounter");
        // } finally{
        //     System.out.println("Program execution completed with exception handling");  
        }
    }
}

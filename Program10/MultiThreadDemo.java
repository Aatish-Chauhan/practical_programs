//Thread class 1
class MyThread1 extends Thread{
    @Override
    public void run(){
        for(int i=1; i<=5;i++){
            System.out.println("Thread 1: Count " + i);
            try {
                Thread.sleep(500); //Sleep for 500 milisecond
            } catch (InterruptedException e) {
                System.out.println("Thread 1 interrupted");
            }
        
        }
    }
}
//Thread class 2
class MyThread2 extends Thread{
    @Override
    public void run(){
        for(int i=1;i<=5;i++){
            System.out.println("Thread 2: Count "+i);
            try {
                Thread.sleep(500); //Sleep for 500 millisecond
            } 
            catch (InterruptedException e) {
                System.out.println("Thread 2 interrupted");
            }
        }
    }
}
//Main class
public class MultiThreadDemo {
    public static void main(String[] args){
        MyThread1 t1= new MyThread1();
        MyThread2 t2= new MyThread2();

        t1.start(); //Start Thread 1
        t2.start(); //Start Thread 2
    }

    
}


class Counter{
    private int count;

    //synchronised keyword prevents multiple thread from 
    // executing this method at the same time 
    public synchronized void increment(){
        count++;
    }

    public int getCount(){
        return count;
    }
}

public class SyncDemo{
    public static void main(String args[]){

        Counter counter= new Counter();

        //thread 1: increments the counter 1000 times
        Thread t1 = new Thread(()->{
            for(int i=0; i<1000;i++) {
                counter.increment();
            }
        });
        //thread 2: increments the counter 1000 times 
        Thread t2 = new Thread(()->{
            for(int i=0;i<1000;i++) {
                counter.increment();
            }
        });
        // starts both thread
        t1.start();
        t2.start();

        try {
            //join() ensures that main thread waits for t1 and t2 to finish 
            t1.join();
            t2.join();
            
        } catch (InterruptedException e) {
            System.out.println("Thread interrupted :"+e.getMessage());
        }
        //Display final output 
        System.out.println("Final Count: "+ counter.getCount());
    }
}
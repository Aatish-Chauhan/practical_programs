

import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;

public class FileIOExample {
    public static void main(String args[]){

        String FileName= "MyFile.txt";
        String content= "This is a File input/output demonstration v.2";

        try(FileOutputStream fos = new FileOutputStream(FileName)) {
        byte[] bytes= content.getBytes();
        fos.write(bytes);
        System.out.println("Data successfully rewritten to file");
        } catch(IOException e){
            System.out.println(e.getMessage());
        }

        System.out.println("Reading from File now ");
        try(FileInputStream fis = new FileInputStream(FileName)){
            int i;
            while ((i=fis.read()) !=-1){
                System.out.print((char) i);
            }
            System.out.println();
        } catch (IOException e){
            System.out.println(e.getMessage());
        }
    }
    
}

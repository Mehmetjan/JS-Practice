package JavaPractice;

import java.util.ArrayDeque;
import java.util.Deque;

public class Practice1{

    public static void main(String[] args) {
        System.out.println("tell me your name");
        int[] array = {1,2,3,4,5,6,7,8,9,10};
        System.out.println(biggestValue(array));
       
         Deque<Boolean> deque = new ArrayDeque<>();
        deque.push(Boolean.valueOf("abc"));
        deque.push(Boolean.valueOf("tRuE"));
        deque.push(Boolean.valueOf("FALSE"));
        deque.push(true);
        System.out.println(deque.pop() + ":" 
              + deque.peek() + ":" + deque.size());
    }

   //write method to select biggest value in int array
   public static int biggestValue(int[] array){
       int biggest = 0;
       for (int i = 0; i < array.length; i++){
           if (array[i] > biggest){
               biggest = array[i];
           }
       }
       return biggest;

      
    }





}
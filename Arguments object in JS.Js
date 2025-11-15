function findMax(){
    var max=0
    for(i=0; i<arguments.length; i++){
        if(arguments[i]>max){
            max=arguments[i];

        }
    }
    return max;
}
console.log(findMax(23,45,87,93,0));

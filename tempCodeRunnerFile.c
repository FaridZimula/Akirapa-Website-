#include <stdio.h>

int main(){
    int age =56;
    int *pAge = &age;
    printf("%d", *pAge);

    return 0;
}
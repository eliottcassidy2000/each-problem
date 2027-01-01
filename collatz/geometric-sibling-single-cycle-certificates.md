# A single ternary sweep for geometric sibling survival, and positive certificates

For positive odd y prime to 3 put a(y)=2 for y≡1 (mod 3), else 1. Choose j≥0 with probability (1−r)r^j, 0<r<1. Move to x_j=(2^{a(y)}4^j y−1)/3 and kill if 3 divides x_j. Include self-returns; count words, not distinct endpoints. Call the substochastic operator T, and S_k=T^k 1 the probability of k successful steps. Extend S_k by zero off the units, including S_0. This is an auxiliary inverse process, not the measure of forward trajectories and not a convergence test.

## Exact sweep

At k≥1 set M=3^k and g(x)=S_{k−1}(x), viewed on residues mod M. Define F on that cycle by

    F(x)=(1−r)g(x)+rF(4x+1).

Then S_k(y)=F(x_0 mod M), so S_k depends only on y mod 3M. This is inductive from S_0: x_{j+1}=4x_j+1. Conversely for each x there is one y per a=1,2, given by 2^a y=3x+1 mod 3M. These have the required classes and odd positive representatives. Thus extrema over x are exact extrema over all physical y.

For j>0 the j-th displacement from x is (4^j−1)(3x+1)/3 with 3-adic valuation v₃(j), by lifting the exponent (or cube repeatedly, each cube adding one). Hence there is just one cycle. Compute F(0) as the first M discounted terms divided by 1−r^M; one reverse sweep now fills F. This costs O(3^k) arithmetic operations through depth k, not a dense table of row times period. The uniform unit average is exactly (2/3)^k since every x occurs twice, the cycle average of F equals that of g and one third of the inputs to g are killed. No uniform resetting of a given start follows.

## One-step certificates

For any c>0 let V=Σ_{i=0}^{k−1}c^(−i)S_i on units. This bounded function is ≥1 and depends only on y mod 3^k. Telescoping gives

    TV−cV = c(c^(−k)S_k−1).

Consequently a lower (upper) comparison c^k≤min S_k (c^k≥max S_k) gives a positive sub- (super-) eigenfunction inequality simultaneously on every lift mod 3^(k+1). Iterate by positivity. In particular if l,u are the respective rates then l^(kn)≤S_{kn}(y)≤u^(kn), and arbitrary lengths obey the corresponding bounds up to fixed factors. The best finite comparison bounds from this construction converge individually: min S_k is supermultiplicative, max S_k submultiplicative. This does not prove they converge to each other.

For t>0 the conditional t-power sum of the surviving word probabilities is exactly
((1−r)^t/(1−r^t))^k S_k(r^t,y)/S_k(r,y)^t, by multiplying the tilted probabilities along each path. Thus e.g. use rows 2 and 4 together for the collision probability when r=1/2.

## Rigorous brackets

At depth 16 use r=1/R. Valid lower and upper rates are respectively

    R=2  .63665   .68905
    R=4  .55355   .79020
    R=8  .44294   .88837

Integer output (R,k,min,max,first minimizing and last maximizing x in the rounded table):
    
    2 16 419980425473588 1488310090561973 27008178 22176433
    4 16 44805153684366 13318948402558183 27008178 28757270
    8 16 1265866046502 86742364573918997 27008178 28757270

Here D=2^59. Each integer entry underestimates D times the true F by at most 3k. Start the backward iteration 64 steps beyond zero with value zero, then continue backwards another M steps. The previous layer contributes at most 3(k−1) by geometric averaging; accumulated downward rounding costs at most 1/(1−r)≤2, omitted tail ≤D·2^(−64)<1. All numerators fit signed 64 bits (≤8D); at k≤16 the index arithmetic fits 32 bits. For each line the checks are D·l^16 ≤ min and max+48 ≤ D·u^16 by direct integer powers. No rounding-sensitive eigenvalue solver is used.

C++17, argument 16:
```cpp
#include<bits/stdc++.h>
using namespace std;
using L=long long;
int main(int argc,char**argv){
 const L D=1LL<<59;
 for(int R:{2,4,8}){
 vector<L>A(1,D);
 for(int k=1,M=3;k<=atoi(argv[1]);++k,M*=3){
 vector<L>B(M);
 auto step=[&](int x,L next){
  int a=x%3;L v=a?A[(((a==1?4:2)*x-1)/3)%(M/3)]:0;
  return ((R-1)*v+next)/R;
 };
 int x=0;
 for(int i=0;i<64;i++)x=(4*x+1)%M;
 auto back=[&](int y){
  int z=y-1;return (z+(((M%4==3?1:3)*z)&3)*M)/4;
 };
 L h=0;
 for(int i=0;i<64;i++){x=back(x);h=step(x,h);}
 assert(!x);
 for(int i=0;i<M;i++){x=back(x);B[x]=h=step(x,h);}
 assert(!x);
 auto [lo,hi]=minmax_element(B.begin(),B.end());
 cout<<R<<" "<<k<<" "<<*lo<<" "<<*hi<<" "<<lo-B.begin()<<" "<<hi-B.begin()<<endl;
 swap(A,B);
 }
 }
}
```

Compare [the prescribed-history block-loss argument](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L3183-L3240): the common idea is a uniform bound on all continuations of a marked start. Its exceptional-index cost and the killed geometric measure here are different.

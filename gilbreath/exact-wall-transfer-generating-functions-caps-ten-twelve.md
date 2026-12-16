# Exact wall-map generating functions at control caps ten and twelve

The [initial wall-transfer count](https://github.com/eliottcassidy2000/each-problem/blob/6b3933116ab4c4f0637d6bbe1e4604cdbda826ab/gilbreath/exact-wall-transfer-generating-functions-fixed-charge.md) uses a finite transducer to count exact compositions of the half-control fold f_a(x)=max(x−a,a−1−x). It counts each distinct function once, rather than counting the words that produce it. The same construction now gives exact rational generating functions at half-control caps K=5 and K=6. For both caps the numerator is one. The denominator coefficient arrays, starting with constant term, are:
    K=5: 1,-1,-1,0,-1,1,0,3,0,5,-5,3,-4,-3,-2,-4,4,-5,10,-7,12,-8,9,-7,5,-5,2,-2
    K=6: 1,-1,-1,0,-1,1,-1,3,0,6,-1,6,-8,1,-5,-11,-1,-18,17,-22,34,-22,46,-25,45,-26,26,-19,-2,-1,-28,19,-40,32,-37,33,-26,26,-14,14,-4,4

The two DFAs have 345 and 974 reachable states, from 93 and 218 initial suffix transformations. At half-charge 18 the counts are **1974 and 2895**, and at half-charge 44 they are **15,629,589 and 39,248,435**. Neither recurrence was inferred merely from agreement at small charges.

**Exact certificate.** Use the transducer function rec(K) from the linked note, changing its coefficient-generation bound from `n<edges.length+24` to `n<edges.length+96`. Run this verification:
~~~js
const qs=[[1,-1,-1,0,-1,1,0,3,0,5,-5,3,-4,-3,-2,-4,4,-5,10,-7,12,-8,9,-7,5,-5,2,-2],[1,-1,-1,0,-1,1,-1,3,0,6,-1,6,-8,1,-5,-11,-1,-18,17,-22,34,-22,46,-25,45,-26,26,-19,-2,-1,-28,19,-40,32,-37,33,-26,26,-14,14,-4,4]];
for(let K=5;K<=6;K++){
 const {seq,det}=rec(K),q=qs[K-5],a=seq.map(BigInt);
 if(det!==[345,974][K-5])throw Error('bad DFA size');
 for(let i=0;i<det+q.length-1;i++){
   const z=q.reduce((s,c,j)=>j<=i?s+BigInt(c)*a[i-j]:s,0n);
   if(z!==BigInt(i===0))throw Error([K,i]);
 }
}
~~~
The homogeneous tail of the product series has the form vT^j w' for one fixed vector w', where T is the integer transition matrix. The verified zero stretch of length det therefore proves the entire tail zero by Cayley–Hamilton. As before, this finite-control statement does not claim that the maps arise from actual prime gaps or prove the Gilbreath bound.

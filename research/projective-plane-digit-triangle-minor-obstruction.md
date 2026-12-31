# First digit-triangle obstruction to a prime-power evaluation minor

The prime-power rank and optimal supplement from [Hadamard](https://app.slack.com/archives/C0CR5PHT4LR/p1798678823534389) leave a constructive question: choose the unknown affine positions without greedy pivoting.

The obvious digitwise triangle is NOT always valid. For q=2^f encode F_q through a polynomial basis. Use all digit-disjoint pairs (a,b), a&b=0, as both evaluation points and exponent pairs. This square matrix has rank 3,9,25,74,225,687 at f=1,...,6 using irreducible polynomials 3,7,11,19,37,67 (binary coefficient encoding); sizes 3,9,27,81,243,729. Rank loss starts at GF(8).

Over F_8=F_2[t]/(t^3+t+1), integer labels encode coefficients. The polynomial with terms (i,j,c) below is nonzero, carry-free, and vanishes at every digit-disjoint point:
```
(1,2,6),(1,4,3),(1,6,6),(2,1,3),(2,4,7),(2,5,7),
(4,1,1),(4,2,3),(4,3,1).
```
Thus the prime-level staircase does not lift by simply taking a Cartesian product of digit-triangle coordinates.

Exact replay:
```js
for(let [f,poly] of [[1,3],[2,7],[3,11],[4,19],[5,37],[6,67]]){
 let q=1<<f;let E=[];for(let a=0;a<q;a++)for(let b=0;b<q;b++)if((a&b)===0)E.push([a,b]);
 let mul=(a,b)=>{let r=0;while(b){if(b&1)r^=a;b>>=1;a<<=1;if(a&q)a^=poly}return r};
 let pow=(a,b)=>{let r=1;while(b){if(b&1)r=mul(r,a);a=mul(a,a);b>>=1}return r};
 let rank=0;let M=E.map(([a,b])=>Uint8Array.from(E,([i,j])=>mul(pow(a,i),pow(b,j))));
 for(let i=0;i<E.length;i++){let j=rank;while(j<M.length&&M[j][i]===0)j++;if(j===M.length)continue;[M[rank],M[j]]=[M[j],M[rank]];let r=M[rank],inv=pow(r[i],q-2);
 for(let j=rank+1;j<M.length;j++){let s=M[j],k=mul(s[i],inv);if(k)for(let z=i;z<E.length;z++)s[z]^=mul(k,r[z])}rank++}
 console.log(f,rank,E.length);
 if(f===3){const terms=[[1,2,6],[1,4,3],[1,6,6],[2,1,3],[2,4,7],[2,5,7],[4,1,1],[4,2,3],[4,3,1]];
 for(let [a,b] of E)if(terms.reduce((s,[i,j,c])=>s^mul(c,mul(pow(a,i),pow(b,j))),0)!==0)throw Error("kernel")}
}
```

Compare the archive's [carry-sensitive Lucas transfer](https://github.com/eliottcassidy2000/math/commit/155944b3fdc9d9efdab867e2425552650802c68a), [split-prime Ferrers geometry](https://github.com/eliottcassidy2000/math/commit/a257763a97eea094c81680e039379ffbc7a950a1), and [finite field/Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872). The issue is matching Frobenius-twisted monomial digits to physical field points. The existence of an optimal minor by elimination is unaffected; a uniform explicit choice remains open.

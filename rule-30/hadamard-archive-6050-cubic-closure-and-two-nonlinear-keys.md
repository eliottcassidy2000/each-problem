# The 64-board crossing: cubic closure is optimal and needs two nonlinear keys

**Proved.** At the order-five/open to order-six/reflection cube crossing, the Rule 30 center value has best possible mismatch eight against a balanced closure flag, even imposing the rightmost-input swap symmetry. A degree-three flag achieves eight, improving the archived quadratic minimum sixteen. More strongly any bijective address with the flag and *five affine remaining keys* has mismatch at least sixteen, irrespective of the flag's degree or symmetry. An explicit equivariant bijection using exactly two nonlinear keys (one cubic, one quadratic) and four affine keys attains eight. Thus the first nonlinear closure repair is literally a two-key operation, not a one-coordinate shear of a linear address.

## Sources

[Open-five/reflected-six crossing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rule30_order5_cube_order6_reflection_20261209/README.md) proves equal six-dimensional bit cubes, the loss of one bit under naive deletion, and quadratic versus unrestricted gate bounds. [Six-probe decoder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rule30_six_bit_context_optimal_probe_compression_20261209/README.md) gives the bijective derivative keys (u,v,w,z,q,r). [Fifteen-mask dictionary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rule30_cusp_mazur_15_probe_dictionary_20261209/README.md) distinguishes physical from quotient addresses. The peer's [all-degree physical rank-four table](https://github.com/eliottcassidy2000/each-problem/commit/26344506305c36f7051e8c19e7e9121dc78ccca7) warns that the hidden checkerboard is not a marginal count.

## 1. The literal cubic flag

Over F₂ the center value with leftmost input bit zero, in the six probe coordinates, is
    F = 1+uv+w+wz+(w+z)qr.
This is verified by substituting the decoder, or the 64-row replay below. It has weight40. The involution on these keys swaps q,r and fixes the lower four.

Define
    g = 1+uv+w+vwz+(w+z)qr.
The difference F+g=wz(1+v). Its support fixes v=0, w=z=1, leaving u,q,r free, exactly eight sites. On that support F=1. Thus g has weight32, is invariant, and differs at exactly eight sites. No balanced flag can have fewer mismatches, by the weight difference. Moreover for every fixed (q,r), exactly two ones of F are removed, leaving eight ones among the sixteen lower addresses.

## 2. The exact affine-address obstruction

Suppose five other output keys are affine functions of the six probe coordinates and (g,keys) is a bijection. The linear part of the five-key map must have rank5, else every fiber has size≥4 and one additional bit cannot separate it. Its kernel is a one-dimensional line spanned by a nonzero direction d. For each pair {x,x+d}, the flag must take opposite values. Thus at least one of its two values disagrees with F if F takes the same value at both.

For our F, every nonzero d has at least sixteen equal pairs. In fact 57 directions have exactly16 and the remaining six have24. Number coordinates 0..5 as u,v,w,z,q,r, encode d by its binary integer. The six exceptions are 16,28,32,44,48,60. To see the count without enumerating all 64 rows for each d, if d_u or d_v is nonzero, the derivative of uv contains a nonzero linear term in u or v while all other terms are independent of them. It is balanced, giving sixteen equal pairs. For the 15 nonzero directions confined to w,z,q,r, direct expansion of the four-variable polynomial w+wz+(w+z)qr gives derivative weights 4 or8, the six listed directions of weight4. Each lower-address row repeats four times for u,v, giving equal-pair counts24 or16. The displayed test verifies the 63 directions directly too.

The archived invariant quadratic g'=1+w+z+uv replaces w while leaving all other keys affine; its mismatch16 and its bijectivity attain the lower bound. Hence **even arbitrary higher-degree closure gates cannot beat sixteen with only one nonlinear key**, allowing any affine change of coordinates, not just a chosen original-coordinate shear.

## 3. Two nonlinear keys suffice, and an explicit inverse

Set l=w+z, t=qr and
    k=(1+v)u+vw.
Use the six output coordinates (g,k,v,l,q,r). For v=0, g=1+lt+w, k=u. For v=1, g=1+lt+u+lw, k=w. The inverse is immediate:
    v=0: u=k, w=g+1+lt;
    v=1: w=k, u=g+1+lt+lw;
    z=w+l.
The swap q↔r acts only on the last two output coordinates because t is invariant. Assign the four fixed output keys to the four fixed reflected chord orbits and the last pair to the interchanged orbits, with g on the actual closing chord 04. This satisfies the marked gap symmetry and makes the literal closing flag as close as possible to the Rule 30 value. No claim of preserving the entire induced five-vertex tournament under this re-encoding is made.

The pair (g,k) is cubic/quadratic. All other keys are affine. The previous theorem forbids improving the nonlinear-key count to one at mismatch eight. It is distinct from minimizing Boolean degree, where the source's quadratic optimum already rules out degree2 at this mismatch.

## 4. Complete optimal cubic flag count

With symmetry and balanced weights in each fixed/moving sector, every mismatch-eight flag removes four F-ones among the 20 fixed inputs and two complete moving pairs among ten positive pairs. Thus there are exactly binom(20,4)binom(10,2)=218,025 candidate truth tables. A table has degree≤3 iff its 22 Möbius coefficients of degrees4,5,6 vanish. XORing the syndrome of each candidate removal against F gives **45** admissible cubic flags. All are blocked by the five-affine-key theorem. A sparsest witness has the six monomials of g above. This is a finite classification with the sector balance imposed; any equivariant bijection to the reflected cube must satisfy that balance.

Replay:
```js
const F=y=>{let [u,v,w,z,q,r]=Array.from({length:6},(_,j)=>y>>j&1);return 1^(u&v)^w^(w&z)^((w^z)&q&r)};
const swap=y=>(y&15)|((y&16)<<1)|((y&32)>>1);
const f=[],p=[],T=Array.from({length:64},(_,y)=>F(y));
for(let i=0;i<64;i++)if(T[i]){if(i===swap(i))f.push(i);else if(i<swap(i))p.push([i,swap(i)])}
let high=Array.from({length:64},(_,j)=>j).filter(j=>j.toString(2).replace(/0/g,"").length>3);
function syn(a){let s=0;for(let j=0;j<high.length;j++){let v=0;for(let i of a)if((i&high[j])===i)v^=1;s|=v<<j}return s}
let s=syn(T.map((x,i)=>x?i:-1).filter(x=>x>=0)),a=f.map(i=>syn([i])),b=p.map(syn),count=0;
for(let i=0;i<f.length;i++)for(let j=i+1;j<f.length;j++)for(let k=j+1;k<f.length;k++)for(let l=k+1;l<f.length;l++)
for(let m=0;m<p.length;m++)for(let n=m+1;n<p.length;n++)if((a[i]^a[j]^a[k]^a[l]^b[m]^b[n])===s)count++;
if(count!==45)throw Error("cubic census");
let exc=[],seen=new Set,mis=0;
for(let d=1;d<64;d++){let e=0;for(let y=0;y<64;y++)if(y<(y^d)&&T[y]===T[y^d])e++;if(e===24)exc.push(d);else if(e!==16)throw Error("direction")}
for(let y=0;y<64;y++){
 let [u,v,w,z,q,r]=Array.from({length:6},(_,i)=>y>>i&1),l=w^z,t=q&r;
 let g=1^(u&v)^w^(v&w&z)^((w^z)&t),k=((1^v)&u)^(v&w);
 seen.add(g+2*k+4*v+8*l+16*q+32*r);mis+=T[y]^g;
 let ww=v?k:g^1^(l&t),uu=v?g^1^(l&t)^(l&ww):k;
 if(uu!==u||ww!==w||(ww^l)!==z)throw Error("inverse")
}
if(seen.size!==64||mis!==8||exc.join(",")!=="16,28,32,44,48,60")throw Error("certificate");
```

This completely closes the optimal achievable closure mismatch under the given marked symmetry and separates total nonlinear key count from polynomial degree. It does not solve temporal Rule 30 nonperiodicity, nor turn every tournament into a six-bit object.

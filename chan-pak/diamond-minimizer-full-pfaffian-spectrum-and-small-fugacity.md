# The sharp diamond stratum has one entire spectrum, and is second near zero fugacity

Let n=2m+1≥7, S the skew ±1 matrix of a regular tournament, y_j² its m squared skew frequencies, and

    F_T(t)=Σ_j [e_j(y_j²)−binom(n,2j)] t^(2j),     N=n−5.

The [sharp second diamond theorem](https://github.com/eliottcassidy2000/each-problem/commit/e41326f3feedd0570b5ca376b67ff383f5584c1e) establishes D≥4N outside the carousel, with equality attained. **Every equality board has exactly the same full Pfaffian defect polynomial**, namely

    F_T(t) = 32 t³ O_N(t),   O_N(t)=((1+t)^N−(1−t)^N)/2.

This agrees with the [optimal single-flip calculation](https://github.com/eliottcassidy2000/each-problem/commit/e9ab00748373601a2e1ed468ef426a0a9db84517), but equality is not assumed to come from a single flip. In particular for the [positive determinant fugacity](https://github.com/eliottcassidy2000/each-problem/commit/f8011993ae7cbcf0e2a0e8eccea225b0f8cddbba) R_T(x), this entire stratum gives the smallest value among non-carousels whenever 0<x≤4/N³. This is not an all-positive-x second-minimum theorem.

## If a spectator pair is removed, only one small switched component matters

Take an equality board. Some root has shore count 1≤C_v≤3: D is their sum, and C_v=0 would give two transitive shores and force the carousel by the binary cross margins. Use the proven [rooted spectator compression](https://github.com/eliottcassidy2000/each-problem/commit/d711a52fdfabe58bc2605be0f7b0157b41d1b86f), whose core retains at most nine paired indices. If any aligned pair is removed, both the lower bound on the core and the ≥8-per-pair tariff must be equalities. In particular its switched-root child has exactly four cyclic triangles, as the actual tariff is twice that child count. Returning the spectators in their clean gaps introduces no new child triangle. Thus the full switched-root child also has exactly four.

Every nontrivial strong component of the switched child has at least four cyclic triangles by the signed component lemma from that reduction. So there is exactly one nontrivial strong component U, of size s≤6 by the strong-tournament triangle bound. The rest (including the switched source) are ordinal singletons. A diamond in the switched board either lies in U or uses three cyclic vertices of U and one spectator. Hence

    D(U)=4(n−5)−4(n−s)=4(s−5),

so s is 5 or 6. With P the sum of the signs before U and b the sign sum on U, regularity requires S_U v=(1+2P+b)1 with P∈{0,−1}; these are exactly the equations from the reduction. Enumerate only labeled tournaments at orders 5 and 6, retaining strong U with four triangles and D(U)=4(s−5). There are 120 and 1440 respectively; the signed equation is possible in all 120 of the first list and **none** of the second. This check has no dependence on n.

If s=5, a principal even subset of U has Pfaffian square 1 (D(U)=0). Among odd subsets of U, adjoin a universal source: three-site subsets give total squared excess 32 (four cyclic triples), and the five-site subset gives zero excess. The last assertion is checked in the same 120-case bank; all squared Pfaffians of the six-site bordered card are 1 on those full cards. One-site subsets give zero as well.

## Ordinal spectators multiply the marked odd sector

Switch the contiguous group of spectators before U if necessary, then reorder so that U precedes the transitive spectator list. This preserves principal Pfaffian squares (switching and permutation give signs only). The skew cross block between U and the spectators is constant, hence of rank one. In the exterior-form expansion, the cross two-form is decomposable and its square is zero. Therefore between any fixed subset of U and any fixed subset of spectators a contributing Pfaffian uses at most one cross pair after cancellation.

For even/even selected sizes the zero-cross contribution is just the product of the two Pfaffians, and the spectator Pfaffian has magnitude 1. For odd/odd sizes the one-cross contribution is the product of alternating sums of Pfaffian cofactors. This is the Pfaffian after bordering each odd list by one universal vertex, and on the transitive side it again has magnitude 1. Summing excesses over subsets therefore multiplies the even core excess by the even-binomial spectator polynomial and the bordered odd core excess by the odd-binomial spectator polynomial. In this case the former is zero and the latter is 32t³, proving 32t³ O_N(t).

If **no** spectator was removed, the core census already has strict D>4(n−5) at orders 13,15,17,19; the retained size bound excludes larger orders. For the three possible unpadded sizes 7,9,11, apply the [same complete cross-margin census](https://github.com/eliottcassidy2000/each-problem/commit/e41326f3feedd0570b5ca376b67ff383f5584c1e) and compute the Pfaffian vector on every completed equality card. The respective numbers of charts are 9,4,4, and the unique nonzero coefficient vectors (degrees listed from 4 upwards) are

    7: (64,0)
    9: (128,128,0)
    11: (192,640,192,0).

They match the same formula. Padded smaller cores were already covered by the first argument.

## A uniform positive window for the true second value

For any other non-carousel board, 8D≥32N+8 and all skew excess coefficients are nonnegative. Hence F_T(t)≥(32N+8)t⁴. For 0<x≤4/N³, put t=sqrt(x/(4+x)), so Nt≤1 and (Nt)^2≤1/N. Now

    O_N(t)/(N t) ≤ sinh(Nt)/(Nt) < 1+(Nt)^2/4.

The first bound is the termwise binomial estimate. The strict second one follows since Σ_(j≥1)1/(2j+1)!<1/4 and Nt≤1. Consequently 32t³ O_N(t)<(32N+8)t⁴. Multiplication by the common positive factor (1+x/4)^m proves the stated second value and its equality stratum for this window. Outside it, one still needs higher-order information for boards with a larger diamond count.

## Three archive lenses

- [Pronic rank-one seam](https://github.com/eliottcassidy2000/math/commit/d88d97f1dcff8b323730896d50b9a9097d8db506): the cross correction lives in one named boundary mode rather than independent arbitrary matches.
- [Rédei / flip / converse parity sectors](https://github.com/eliottcassidy2000/math/commit/5bfd341176e3429a06def0e8a1ec632b5c880f6): distinguish a forced parity from a count, here by keeping both even and odd slice multiplicities.
- [Gilbreath fan’s localized quadratic reads](https://github.com/eliottcassidy2000/math/commit/7a4a7c968fcc8936b828d37f464936515a995ab4): use the full support localization before padding; the invariance of one aggregated coefficient would not suffice.

## Replay

The small signed-component census below is standalone. For the unpadded checks use the cited complete census at m≤5. Immediately before its `if(D<min)` branch, for each D=4(n−5), convert the enumerated g to a skew matrix S (off-diagonal 2g−1, zero diagonal); run `pf(S,mask)` from below on each even mask and sum `pf(S,mask)**2-1` by cardinality. This gives the three recorded vectors and chart counts.

```js
const pop=x=>{let y=0;while(x){x&=x-1;y++}return y};
const mat=(n,z)=>{let A=Array.from({length:n},()=>new Int8Array(n)),p=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,p++){A[i][j]=(z>>p&1)?1:-1;A[j][i]=-A[i][j]}return A};
const strong=A=>{let n=A.length;for(let s of [-1,1]){let m=1;for(let j=0;j<n;j++)for(let k=0;k<n;k++)if(m>>k&1)for(let l=0;l<n;l++)if(A[k][l]===s)m|=1<<l;if(m!==(1<<n)-1)return false;}return true};
function pf(A,m){if(!m)return 1;let bit=m&-m,i=31-Math.clz32(bit),jMask=m^bit,s=1,v=0;for(let B=jMask;B;B&=B-1){let b=B&-B,j=31-Math.clz32(b);v+=s*A[i][j]*pf(A,jMask^b);s=-s}return v;}
const out=[];
for(let n of [5,6]){let valid=0,signed=0,bmap={};for(let mask=0;mask<1<<(n*(n-1)/2);mask++){
 let A=mat(n,mask);if(!strong(A))continue;let c=0,D=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)c+=+(A[i][j]===A[j][k]&&A[j][k]===A[k][i]);
 if(c!==4)continue;
 for(let S=0;S<1<<n;S++)if(pop(S)===4)D+=+(Math.abs(pf(A,S))===3);
 if(D!==4*(n-5))continue;valid++;let cnt=0;
 for(let z=0;z<1<<n;z++){let v=Array.from({length:n},(_,i)=>(z>>i&1)?-1:1),b=v.reduce((a,b)=>a+b,0);
  for(let P of [0,-1])if(A.every(row=>row.reduce((a,s,i)=>a+s*v[i],0)===1+2*P+b))cnt++;}
 if(!cnt)continue;signed++;
 let B=A.map(row=>[...row,-1]);B.push([...Array(n).fill(1),0]);
 let E={},O={};for(let S=0;S<1<<n;S++){let j=pop(S),X=(j%2===0?E:O);X[j]=(X[j]??0)+pf(B,S|((j%2)<<n))**2-1;}
 let key=JSON.stringify([E,O]);bmap[key]=(bmap[key]??0)+1;
 }out.push([n,valid,signed,bmap]);}
console.log(JSON.stringify(out));
```

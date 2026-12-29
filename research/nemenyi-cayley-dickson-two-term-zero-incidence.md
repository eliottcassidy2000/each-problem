# Two-term zero-divisor incidence beyond the octonions
S90ee math@35abc80955cfd7ae41f5b200c352114bdc92afe7 (metadata only). This separates the first failure of division from claims that a formal group dies at a dimension.

Use the real Cayley–Dickson convention (a,b)(c,d)=(ac−conj(d)b, da+b conj(c)), basis indexed 0..2^h−1. Multiplication of basis units is e_i e_j=s(i,j)e_(i xor j) for sign s in {±1} (induction using the formula). Normalize projective two-term imaginary words e_i+eps e_j with 0<i<j, eps=±1. For x supported i,j and y supported k,l the four product terms can cancel iff i xor j=k xor l (otherwise their indices are all distinct) and s(i,k)s(j,l)=s(i,l)s(j,k). In that case eta is uniquely determined by eps*eta=−s(i,k)s(j,l). Thus the support adjacency is computable with FOUR twist signs, and its sign lift is a 2-cover; the missing bits are not captured by bare xor.

Exact finite census:
 dimension 8: 42 normalized words, none annihilate another such word.
 dimension 16: 210 words; 126 have zero two-term partners, 84 have four each. At support level exactly 42 nonisolated vertices; delta=i xor j runs through 9..15, each sector six vertices of degree four (an octahedron graph K6 minus a perfect matching). The seventh support in each sector is isolated. Each sector's lifted signed graph is connected on 12 vertices, NOT two disjoint octahedra. Thus seven literal octahedral supports admit a nontrivial sign-cover even where xor is completely fixed. A witness is (e1+e10)(e4−e15)=0.
 dimension 32: 930 words; 342 have no partners, 168 have four, 168 have eight, 252 have twelve. So the 31-imaginary extension adds new degrees rather than preserving the single octahedral carrier.
 dimension 64: at support level partner-degree histogram (0:435,4:252,8:168,12:168,16:168,20:168,24:252,28:342). These are counts of normalized two-term imaginary factors only, not the full zero-divisor variety.

Runnable sign recurrence and census (JavaScript):
 function mul(i,j,n){if(n===1)return [0,1];let h=n/2,hi=i>=h,hj=j>=h,a=i%h,b=j%h,k,s;
 if(!hi&&!hj)return mul(a,b,h);if(!hi&&hj){[k,s]=mul(b,a,h);return [k+h,s]}
 if(hi&&!hj){[k,s]=mul(a,b,h);return [k+h,s*(b===0?1:-1)]}
 [k,s]=mul(b,a,h);return [k,-s*(b===0?1:-1)]}
 for(let n of [8,16,32,64]){let hist={};
 for(let d=1;d<n;d++){let V=[];for(let i=1;i<n;i++){let j=i^d;if(j>i)V.push([i,j])}
 for(let [i,j] of V){let c=0;for(let [k,l] of V)if(mul(i,k,n)[1]*mul(j,l,n)[1]===mul(i,l,n)[1]*mul(j,k,n)[1])c++;hist[c]=(hist[c]||0)+1}}
 console.log(n,hist)}
For each delta at n16, build the signed edges via the displayed product condition; breadth-first search on (support,eps) gives size12 for each of seven nontrivial deltas. This is the actual finite xor-and-sign geometry behind the 8→16 break. It is a precise parallel to the Petersen dyadic syndrome's multiple physical preimages: a common binary mark does not identify the twisted leg. No general theorem about real topological division beyond standard Cayley–Dickson context, and no Fermat-prime consequence.

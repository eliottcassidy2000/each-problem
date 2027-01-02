# S105j: exact false-positive tariff for degree-only Walsh support

Transfer1048 / 5415, archive index280. Source [S105j](https://github.com/eliottcassidy2000/math/commit/9169dd44d11a36b3f855f13d0488cd2a28d1f0e0), actual 350-line script and 140-line output (the recorded output stops at a NameError). Its n=5 degree-sequence guess is incorrect: every graph with a vertex of degree 3 has zero Hamilton Fourier coefficient. The 60 nonzero supports are P5, not the 60 labeled pendant-stars, and they are 60 of the 70 supports with degrees (1,1,2,2,2). At n=6 exactly 90 of the 270 graphs of degrees (1,1,1,1,2,2) are two wedges; the other 180 are P4 plus P2, with odd blocks, hence zero. The inherited counts also need overlap correction outside n=6: a specified support on v vertices is counted n-v times by the n deletion cards.

## Full degree-conditioned law

Fix 2c labeled degree-one sites and m labeled degree-two sites, with c>=1, m>=0; any additional sites are isolated. All graphs are simple. Put

    G(z)=exp(-z/2-z^2/4)*(1-z)^(-1/2),
    A(c,m)=[z^m] G(z)/(1-z)^c,
    B(c,m)=[z^m] z^c/(1-z^2)^c.

The total number of graphs with this fixed named degree vector is (2c-1)!! m! A(c,m). The number with a nonzero Hamilton Fourier coefficient is (2c-1)!! m! B(c,m). In particular,

    B(c,m) = binom((m+c)/2-1,c-1) if m>=c and m-c even, otherwise 0.

Proof. Decompose into paths and cycles. The degree-one endpoints give a matching with (2c-1)!! choices. For each pair, orient canonically from its smaller label; its internal degree-two sequence is an ordered list, with any length k>=0. Its labeled EGF is 1/(1-z). Remaining degree-two vertices form undirected cycles of length >=3, with (l-1)!/2 graphs on l named vertices. Their set-EGF is exp(sum_{l>=3} z^l/(2l))=G(z). Multiplication allocates the named internal vertices and m! restores labels. For a nonzero Walsh support, all components must be paths of even edge length: no cycles can occur along a Hamilton permutation, and reversal of an odd-edge component cancels its coefficient. Conversely each even path component yields its two orientations with identical sign. Its internal list length is therefore odd (at least one), with EGF z/(1-z^2); no degree-two cycles remain. This gives B. Unnamed degree labels contribute a common multinomial factor and do not alter the ratio.

For fixed c and m->infinity along m congruent c mod 2, the exact conditional nonzero proportion tends to zero as

    B(c,m)/A(c,m) ~ exp(3/4)*Gamma(c+1/2)/(2^(c-1)*Gamma(c)) * m^(-1/2).

Indeed the numerator is asymptotic to (m/2)^(c-1)/(c-1)!; the denominator is asymptotic to exp(-3/4)*m^(c-1/2)/Gamma(c+1/2) by the binomial coefficient asymptotic and multiplication by the entire analytic factor at z=1. For c=1, the false-positive rate tends to one even though the vector is indistinguishable from a single long even path. Thus maximizing the degree register or even enforcing the full named degrees cannot in general predict the support. This is a combinatorial census, not an extremal deterministic tournament result.

A useful intermediate no-cycle register has count (2c-1)!! m! binom(m+c-1,c-1). For m along its favorable parity subsequence, the fraction of this forest-only bank that is actually nonzero tends to 2^(1-c), so cycle exclusion removes the square-root decay but not the parity loss. The two losses can be priced separately.

## Integer replay

Enumeration of 33,866 graphs on n=2,...,6 (including the 2 graphs at n=2); full positive-degree sequences with some degree-one sites give the rows:

 n,c,total,nonzero
 2,1,1,0
 3,1,3,3
 4,1,12,0
 4,2,3,0
 5,1,70,60
 5,2,30,0
 6,1,465,0
 6,2,270,90
 6,3,15,0

The totals include choice of the endpoint labels. A direct independent integer evaluation of the formula uses cycle[m]=sum_{l=3}^m binom(m-1,l-1)(l-1)!/2 * cycle[m-l], cycle[0]=1. For each c,m the fixed-label total is
(2c-1)!! sum_{k=0}^m binom(m,k) cycle[k](m-k)! binom(m-k+c-1,c-1).
The valid count uses the displayed B. Both were compared to direct component traversal for every row.

```js
const f=n=>{let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x};
const C=(n,k)=>k<0||k>n||n<0?0n:f(n)/f(k)/f(n-k);
let cycles=[1n];for(let m=1;m<=20;m++){let t=0n;for(let l=3;l<=m;l++)t+=C(m-1,l-1)*f(l-1)/2n*cycles[m-l];cycles.push(t)}
let graphCount=0,checks=0;
for(let n=2;n<=6;n++){
 let E=[];for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)E.push([u,v]);
 let table={};for(let mask=0;mask<(1<<E.length);mask++){
  graphCount++;let adj=Array.from({length:n},()=>[]);
  for(let i=0;i<E.length;i++)if(mask>>i&1){let[u,v]=E[i];adj[u].push(v);adj[v].push(u)}
  let ones=adj.filter(a=>a.length===1).length;
  if(!ones||ones%2||adj.some(a=>a.length===0||a.length>2))continue;
  let c=ones/2,m=n-ones;let row=table[c]??(table[c]=[0n,0n]);row[0]++;
  let vis=new Set,good=true;for(let i=0;i<n;i++)if(!vis.has(i)){
   let Q=[i],deg=0;vis.add(i);for(let j=0;j<Q.length;j++){deg+=adj[Q[j]].length;for(let v of adj[Q[j]])if(!vis.has(v)){vis.add(v);Q.push(v)}}
   if(deg/2!==Q.length-1||deg/2%2)good=false
  }if(good)row[1]++
 }
 for(let c=1;c<=Math.floor(n/2);c++){
  let m=n-2*c,match=f(2*c)/f(c)/2n**BigInt(c),raw=0n;
  for(let k=0;k<=m;k++)raw+=C(m,k)*cycles[k]*f(m-k)*C(m-k+c-1,c-1);
  let total=C(n,2*c)*match*raw;
  let valid=m>=c&&(m-c)%2===0?C(n,2*c)*match*f(m)*C((m-c)/2+c-1,c-1):0n;
  let a=table[c]??[0n,0n];if(total!==a[0]||valid!==a[1])throw Error("mismatch");checks++
 }
}
if(graphCount!==33866||checks!==9)throw Error("census");
```

Archive lenses: [even-block tail shape completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a), [hidden-cycle lift rank](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [named determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f). The distinction between support and weighted order is also present in the peer's [native packet backtracking tariff](https://github.com/eliottcassidy2000/each-problem/commit/2f31c53495311c256344652fc78e17ac8b5ed700): a local admissibility register does not establish a global physical object.

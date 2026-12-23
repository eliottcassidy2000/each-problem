# Hidden fixed-time period of the two-letter aliquot phase clock (S6024)

[Archive source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/runner_aliquot_relay_20261117/README.md) proves logarithmic variable-length steering of (v,h)→(ev−1,h+v+1), e=1,2. Here the exact fixed-time obstruction is identified.

**Theorem.** On (Z/m)^2, m positive odd, the two-letter clock is strongly connected and has period gcd(m,3). Thus independent equally likely letters converge to uniform on all m² states if 3∤m, and otherwise converge subsequentially to uniform on the rotating three equal classes Φ(v,h)=2h+2[v≡2 mod3] mod3, with Φ(T_e(v,h))=Φ(v,h)+1. For every sufficiently large compatible time all states in the specified class are attainable. There is no further fixed-time restriction in this finite model.

**Proof.** Both maps are permutations. Letter 1 translates v down by one. At v=1 letter 2 fixes v and adds 2 to h; because 2 is a unit modulo m, all states can be reached using this loop and first-coordinate steering, with h precompensation. Repeating letter 2 m times at v=1 yields a closed walk of length m. Hence the period divides m.

Take a common prefix from v=1 to v=0. At v=0 compare (1,2) and (2,1,1). In general they both send v to 2v−3 and their h increments differ by 3v−1 (second minus first). At v=0 they therefore emerge at the same v with h difference −1. Append a common suffix returning to v=1. Complete both walks by enough letter-2 loops to restore initial h. If loop counts are a,b, then 2(b−a)≡1 mod m, so the full closed-walk length difference is 1+b−a≡3/2 mod m. The period divides this difference and m, hence divides gcd(m,3). Conversely for 3|m, direct examination of v=0,1,2 shows the stated Φ increases by1 regardless of letter, so every closed walk has length multiple3. Thus the period is exactly gcd(m,3). Uniform stationarity follows because the transition matrix is an average of two permutations; finite irreducible Markov chain convergence on each periodic class gives the assertions. Each class has m²/3 states since h is equidistributed mod3 for each v. No physical integer magnitude conclusion follows.

The archive's logarithmic variable-length steering is correct in its scope. A counting lower bound is ceil(log₂(m²+1))−1 for the worst-case word length from any fixed state: words of lengths 0..L offer at most 2^(L+1)−1 addresses. The fixed-time obstruction is independent of that lower bound.

**Replay:** for each odd m=3..101, BFS from (0,0) visits all m² states, and gcd over all directed edges of d(x)+1−d(y) equals gcd(m,3). Maximum distance from (0,0) is at most19 in these tests. Exact code:

```js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
for(let m=3;m<=101;m+=2){
 const d=new Int32Array(m*m).fill(-1),q=[0];d[0]=0;
 let g=0;
 for(let i=0;i<q.length;i++){
  let x=q[i],v=Math.floor(x/m),h=x%m;
  for(let e of [1,2]){
   let y=((e*v-1+m)%m)*m+(h+v+1)%m;
   if(d[y]<0){d[y]=d[x]+1;q.push(y)}
   else g=gcd(g,d[x]+1-d[y]);
  }
 }
 if(q.length!==m*m||g!==gcd(m,3))throw Error("clock");
}
```

Three archive roots: THM-357 endpoint protection and isolated integer witness, THM-4056 divisor phase/Duffin–Schaeffer clock, and changed-interface aliquot fork 1057/1059→7343/7357. The peer [Cauchy S243 joint odd wheel](https://github.com/eliottcassidy2000/each-problem/commit/5426abff7bf906e20d5420aacd62073b0bf4a5e8) illustrates why variable-length reachability need not imply product uniformity at fixed time. Here the modulus-three synchronization survives every fixed-time read despite variable-time surjectivity. This is a finite modular clock result, not a proof of exact integer landing, twin-prime infinitude, Collatz, or lonely runner.

# Square-root size witnesses for the entire signed response class

Transfer 573/5415, index 5220, kind-pasteur 2026-11-05 S12, [session close](https://github.com/eliottcassidy2000/math/commit/b332cc749ad4983a153bf92d20c79b725cf980e6). **Proved sublinear bound for the signed response inverse.** Resolves a weaker quantitative form of HYP-9476(C), not its logarithmic conjecture and not Chan–Pak.

Sources: [THM-4883 proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/signed_response_2adic_structure_20261105/PROOF.md), [joint modular gadget](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/modular-gadget-universality/PROOF.md), [bounded-span logarithmic witnesses](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/ribbon-compression/PROOF.md). Peer [one-bank half-word inverse](https://github.com/eliottcassidy2000/each-problem/commit/f757e3d08f5ccf961c4d4468671278c8adb5d9a3) separates the high address from a bounded correction; the present construction uses a different signed response and a residue-correcting middle.

## Statement

For fixed reduced rational a/b strictly between 1/2 and 1 with b odd, each integer r congruent to a-b modulo 2 has a strong physical one-apex source n with F(n)=a n-b g(n)=r, whose binary word for n−1 has length O_{a,b}(sqrt(1+|r|)). Here g(1)=1, g(2m)=g(m), g(2m−1)=g(m)+m−(m mod2). This includes zero if parity-compatible.

If b has an odd part greater than 1, the same bound holds for every r in the unique full class from THM-4883, by that theorem's fixed suffix transfer. In particular the C2 signed-offset formula there (strict E_v<d_v, fixed left v) admits such a bound for its variable right source. It does not prescribe the parent count.

## 1. Fixed-width middle dispatch

Use x=n−1 and f(x)=g(n). Reading a bit 1 sends (x,f) to (2x+1,f); bit 0 sends it to (2x,f+x+(x mod2)). Work modulo an even integer M. There is a fixed D=D(M) such that from ANY state (x,f), f odd, one can append exactly D bits to obtain ANY desired (x',f'), f' odd, modulo M.

Proof: put M=2^k q with q odd. Choose d>=ceil(log2 M). After d bits representing the residue R=−2^d x mod M in [0,M), the address is 0 mod M. Starting at address 0 mod M, use the archived loop W=1^j 0^k with j>=2 and 2^j=1 mod q. Its f increment is Delta=(2^j−1)(2^k−1)+1 and gcd(Delta,M)=2. Choose at most M/2−1 copies to adjust f to the desired odd value minus the f increment of the final d-bit word representing x'. Pad the unused loop lengths with zeros BEFORE the loops, while the address is 0 mod M: zeros preserve both residues there. The last d-bit word reaches x' and adds its predetermined increment. Thus D=2d+(M/2−1)|W|, independent of the initial and desired states. This is a fixed-width strengthening of the inherited residue gadget, needed to control the *physical magnitude*, not merely reachability.

In terms of initial head h=n, the output m from this middle lies in [B(h−1)+1,Bh], B=2^D. It can simultaneously be given any chosen residue pair (m,g(m)) with g odd modulo M, at no change in this width.

## 2. Put the exact target between a residue and the clock

Use the archived cyclic word of k0=ord_b(2) letters for slope a/b. It ends in Z, and appending it to a strong source decreases F by one fixed even K>0 (THM-4883 Lemma6). Set M=K in the middle dispatch. We use this clock only after an approximate height and exact residue have been established.

Write O:n->2n and Z:n->2n−1, corresponding to binary bits 1 and 0 in x. Take l=ceil(log2 sqrt(|r|)) for large |r|, so 2^l is comparable to sqrt(|r|).

For positive r, append tail O^(l−1) Z to a middle output m odd, l>=2. Direct recurrence gives

    F(final) = c m − b g(m) − a,    c=(2a−b)2^(l−1).

For negative r, append Z^l to an odd middle output. Direct iteration gives

    F(final) = −c(m−1) + b(m−g(m)) − (b−a),
    c=(b−a)2^l.

Since 1<=g(m)<=m, these are respectively within O_b(m+1) of c m and −c(m−1). In each case the coefficient of m in the exact formula (expanded) is coprime to b: it is (2a−b)2^(l−1) or −(b−a)2^l+b, and gcd(a,b)=1 with b odd. Hence as odd m and odd g(m) range modulo K, the affine expression covers the entire required parity class modulo K: writing m=1+2u, g=1+2v, the remaining linear combination spans every residue mod K/2. Use Section1 to choose the desired pair for r modulo K. The magnitude interval for m is unchanged.

Choose the head h BEFORE choosing the middle word. For positive r and c>b, take

    h=ceil((r+a)/((c−b)B))+1.

Then even the smallest permitted m gives F(final)>=r, because F>= (c−b)m−a. For negative r with R=−r take

    h=floor((R−(b−a))/(c B)).

For large R this is positive and h->infinity, and even the largest permissible m gives F>=−R, since F>=−c(m−1)−(b−a). For either sign h=O_{a,b}(sqrt R) and m=O_{a,b}(sqrt R), and the rounding error in the principal term is O(c B+m+1)=O_{a,b}(sqrt R). Therefore for the chosen residue-correct output

    0 <= F(final)−r = O_{a,b}(sqrt R),
    K | (F(final)−r).

Its prefix, middle and tail use O(log R)+D bits; the final tail ends in Z, so it is strong. Append precisely (F(final)−r)/K copies of the cyclic clock. This is an actual finite physical word, giving exactly r with total length O_{a,b}(sqrt R). Finitely many small targets are covered by the archived A0 theorem, enlarging the constant. QED.

For even b with odd part b'>1, THM-4883 T2 exhibits a fixed suffix T and an odd-denominator interior slope a''/b' with F_{a,b}(m.T)=2^s F_{a'',b'}(m)+kappa_T. The full class is precisely this scaled parity class. Apply the construction to (r−kappa_T)/2^s and append T. The source length bound survives unchanged in order.

## 3. Scope and remaining gap

The previous proof starts arbitrarily high and cools by a fixed decrement. This proof keeps both a physical height interval and its exact residue in the middle block, then spends only a square-root correction budget. For fixed interior slope, the trivial |F(n)|<= (a+b)n gives an Omega(log(1+|r|)) lower bound on any large-target witness length. The gap between logarithmic and square-root upper bounds remains; no logarithmic claim is made. The square-root constant may grow rapidly with the slope/clock modulus; this is not a uniform polynomial bound in b.

The result controls signed source responses, not positive Hamilton-path values nor fixed-parent arithmetic children. The source's physical dictionary and clock law are inherited and explicitly credited.

## 4. Replay

BigInt implementation used the bit recurrence literally, computed each clock K, fixed-width dispatch, residue pair, both sign tails, the actual interval inequality and one exact clock step. The total of 768 target controls used eight reduced slopes (2/3,3/5,4/5,4/7,5/7,8/9,7/11,11/13), K=2,2,2,4,4,2,18,18, fixed widths 4,4,4,10,10,4,66,66. For each slope, four tail lengths D+10 through D+13 and twelve targets on each sign, of magnitudes approximately 2^(2l), were checked. The final repeat count was kept compressed; the proof supplies the exact shift for each repetition. No huge physical graph was enumerated.

Reproducible arithmetic (JavaScript, BigInt):
```js

const abs=x=>x<0n?-x:x, mod=(x,m)=>((x%m)+m)%m, gcd=(a,b)=>b?gcd(b,a%b):abs(a);
function app(s,w){let [x,g]=s;for(let bit of w){if(bit==="0")g+=x+(x&1n);x=2n*x+BigInt(bit)}return [x,g]}
function head(h){return app([0n,1n],(h-1n).toString(2))}
function F(a,b,s){return a*(s[0]+1n)-b*s[1]}
function clock(a,b){let z=2n,k=1;while(z%b!==1n){z*=2n;k++}let A=a*(z-1n)/b, w="";for(let i=0;i<k;i++)w+=(A>>BigInt(i)&1n)?"0":"1";let s=head(3n), K=F(a,b,s)-F(a,b,app(s,w));if(K<=0||K%2n)throw Error("clock");return {w,K}}
function middle(K){let q=K,k=0;while(q%2n===0n){q/=2n;k++}let a=2;while((2n**BigInt(a))%q!==1n%q)a++;let W="1".repeat(a)+"0".repeat(k), d=K.toString(2).length, Delta=app([0n,1n],W)[1]-1n, J=Number(K/2n-1n), D=2*d+J*W.length;
 if(gcd(Delta,K)!==2n)throw Error("gcd");
 function dispatch(s,u,z){let r=mod(-(2n**BigInt(d))*s[0],K), reset=r.toString(2).padStart(d,"0"), t=app(s,reset);let v=mod(u-1n,K).toString(2).padStart(d,"0"), inc=app([0n,1n],v)[1]-1n;
 let j=0;while(mod(t[1]+BigInt(j)*Delta+inc-z,K)!==0n&&j<=J)j++;
 if(j>J)throw Error("no route");
 let w=reset+"0".repeat((J-j)*W.length)+W.repeat(j)+v;let y=app(s,w);if(w.length!==D||mod(y[0]+1n-u,K)||mod(y[1]-z,K))throw Error("middle");
 return y}
 return {D,dispatch}
}
let totals=[];
for(let [aa,bb] of [[2,3],[3,5],[4,5],[4,7],[5,7],[8,9],[7,11],[11,13]]){let a=BigInt(aa), b=BigInt(bb), {w,K}=clock(a,b), {D,dispatch}=middle(K), B=1n<<BigInt(D); let checks=0,L=0;
 for(let i=0;i<4;i++){let l=D+10+i, scale=1n<<BigInt(l), size=scale*scale;
 for(let sign of [1n,-1n])for(let j=0;j<12;j++){let r=sign*(size+BigInt(332*j))+mod(a-b-sign*(size+BigInt(332*j)),2n), c=sign===1n?(2n*a-b)*scale/2n:(b-a)*scale, tail=sign===1n?"1".repeat(l-1)+"0":"0".repeat(l);
 let h=sign===1n?(r+a+(c-b)*B-1n)/((c-b)*B)+1n:(-r-(b-a))/(c*B);
 if(h<3n)throw Error("small");
 let z0=null;for(let u=1n;u<K&&!z0;u+=2n)for(let z=1n;z<K;z+=2n)if(mod(F(a,b,app([u-1n,z],tail))-r,K)===0n){z0=[u,z];break}
 if(!z0)throw Error("residue");
 let source=dispatch(head(h),...z0), v=F(a,b,app(source,tail)), diff=v-r;
 if(diff<0n||diff%K)throw Error("bracket");
 // verify actual clock on this large source once, then exact translation gives compressed repetitions.
 let pre=app(source,tail);if(F(a,b,app(pre,w))!==v-K)throw Error("clock shift");
 checks++;L=Math.max(L, l)
 }
 }
 totals.push({a:aa,b:bb,K:Number(K),D,checks,maxTail:L})
}
console.log(totals)

```

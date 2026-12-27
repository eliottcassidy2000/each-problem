# A mixed 11/14/34-step Collatz gate bank still has at most two reverse histories

Take the [eleven-step separator](https://app.slack.com/archives/C0CR5PHT4LR/p1798387851062309), the [three fourteen-step separators](https://github.com/eliottcassidy2000/each-problem/commit/2b144be50b8834522e21c4e94a214716cfaa8025), and the [five pairs of thirty-four-step merges](https://github.com/eliottcassidy2000/each-problem/commit/79141566b4b13ade7d555c4be4805fe9b08c45e7). Treat these as fourteen single-trajectory words, four separators and ten merge branches. Any finite script has a literal positive source cylinder, by invertibility of each odd numerator in the next dyadic congruence. This is a finite single-trajectory composition, not a claim that a pair stays separated after its merge.

Mark the total odd count a, and take the ternary exit address of the complete word (not its unnormalized carry). Then, on this mixed bank, the address determines the whole script except that the first gate, if a merge, has two possible branches. In particular mixing these particular variable clocks cannot compound the reverse branching. No fixed total step horizon is needed: it is recovered by decoding the named gates.

## A short suffix bank, including the apparent overlap

Let a gate have (p,q,c)=(3^s,2^k,C) so output is (p x+c)/q. Its own normalized suffix address is z=(c/q) mod p. If Z is the whole normalized address and U is the preceding one, the exact update in 3-adic coordinates is Z=(p U+c)/q. In particular the last gate is exposed at its own modulus p, independent of the incoming word. The normalized address algebra uses inverses of 2 only in powers of 3.

Use the short read mod 3^9=19683:
* The fourteen-step separators give residues 2764,11260,496.
* The thirty-four-step merges give 3071 (two pairs) or 4916 (three pairs). At full modulus 3^22 the five pair addresses are distinct. The high and low branch have equal address at this modulus.
* The eleven-step separator alone gives 577 mod 3^7. This overlaps 2764 after reducing mod 3^7. But if a predecessor exists, its exit is necessarily 1 or 2 mod 9 (check the preceding residue list, and 577 mod 9 for the eleven-step gate). Then Z=(2187 U+2903)/2048 gives just 9325 or 13699 mod 3^9, disjoint from all other cases. The tempting overlap 2764 would need predecessor U≡4 mod 9, which the bank does not have.

If the remaining odd count is 7, it is the standalone eleven-step gate, recognized at its own modulus. If it is at least 9, the short read separates the last family, with the full 3^22 read distinguishing the last merge pair when needed. The seven possible short reads {2764,11260,496,3071,4916,9325,13699} are disjoint from their translate by 4 mod 3^9.

After recovering the last separator there is just one predecessor address: (qZ−c)/p read at the remaining modulus. For a merge pair, its two carries differ by 4p, so the two candidate predecessors differ by 4. At positive remaining odd count at most one can be valid: use the disjoint short bank when the remaining count is at least 9, and the single residue 577 mod 3^7 at remaining count 7. At remaining count zero both are legal, and that is precisely the first-gate ambiguity. Iterate this argument. It uses the past residue again at each stage, not an assumption that exit addresses are independent.

For length m in gates there are 9·14^(m−1) marked address classes, of which 5·14^(m−1) have two histories. For the cumulative census through four gates this gives 41,370 scripts, 26,595 classes and 14,775 double classes, checked directly below. The theorem applies to this named bank, not all 83,569 renewable primitive cylinders or an infinite positive integer gate itinerary.

## Exact replay

```js
console.log((function(){
function inv(a,m){let r=m,s=0n,t=1n;while(a){let q=r/a;[r,a]=[a,r%a];[s,t]=[t,s-q*t]}return(s%m+m)%m}
let sep=[[7,11,2903n],[9,14,34159n],[9,14,34447n],[9,14,36751n]], lows=[39966604313n,41256549401n,35940981785n,35396786201n,36621226265n], M=3n**22n;
let bank=sep.map(([a,k,C],i)=>({a,k,C,name:i,merge:false}));for(let i=0;i<5;i++)for(let b=0;b<2;b++)bank.push({a:22,k:34,C:lows[i]+4n*M*BigInt(b),name:i+4,merge:true});
let my=new Map(),s=0;for(let l=1;l<=4;l++){function rec(left,a,k,C,names,first){if(!left){let mod=3n**BigInt(a),z=(C*inv(1n<<BigInt(k),mod))%mod,key=a+":"+z,old=my.get(key);if(old){if(!first||old.names!==names||old.count!==1)throw Error(key);old.count++;}else my.set(key,{names,count:1,first});s++;return}for(let g of bank)rec(left-1,a+g.a,k+g.k,3n**BigInt(g.a)*C+(1n<<BigInt(k))*g.C,names+g.name,first??g.merge);}rec(l,0,0,0n,"",null);}
if([...my.values()].some(x=>x.count!==(x.first?2:1)))throw Error("fiber size");return {s,classes:my.size,two:[...my.values()].filter(x=>x.count===2).length};
})());
```

## Checked archive parallels

* [Rank-one ribbon floor transfer](https://github.com/eliottcassidy2000/math/commit/070f92eda017b994412258e7ea194ccd00c49e86) singles out one local seam where a register can be lost; here the short suffix separates all interior branch choices, leaving only the initial binary freedom.
* [Ten-site recursive quartet socket](https://github.com/eliottcassidy2000/math/commit/9b1ceb4fc1df09ee710e015bfddab284d004deb0) illustrates why composition needs a state larger than the terminal scalar. Here the total odd count is part of the address, while the step horizon is decoded.
* [Backward Rule 30 missing-letter register](https://github.com/eliottcassidy2000/math/commit/e4d816c6576abcae825fda3449e3c4c4732b3e5d) uses an absent local symbol to make an observed relation stricter. The apparently ambiguous 2764 suffix is removed here by the missing predecessor digit 4 mod 9.

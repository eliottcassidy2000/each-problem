# Initially novel multiples of three have fresh high-gain mergers at clock one

2026-12-30. Follow-up to the peer's conditioned later-site lemma https://github.com/eliottcassidy2000/each-problem/commit/e4ead7113efb7e2ade2194015031b2843cf459f8. Use shortcut T and inverse E(y)=2y, O(y)=(2y-1)/3 when legal. Let H(x) be first meeting time with a smaller positive source, including time zero.

Every positive multiple of three x is novel: reverse ancestry consists exclusively of repeated E (divisibility by three is preserved), so no smaller positive ancestor reaches it. Restrict to odd multiples x=6m+3. Its first forward site y=(3x+1)/2 is a unit with residue2 mod3. Instead of the principal O(y)=x, take the actual reverse word EEO EO:
   w=O(E(E(y)))=4x+1,
   z=O(E(w))=(16x+3)/3=32m+17.
Both odd inverse steps are legal for all these x. The first incoming edge at y is E rather than the principal O. The endpoint z runs over a fresh Haar coordinate modulo every power of three, because 32 is a ternary unit.

Fix t>=2. Use the sharp inverse gain bank at threshold 8t from https://github.com/eliottcassidy2000/proven-conjectures/commit/5a499fecd0cd26936d8f0b6843ecf57239b1973d: positive measure >=c/t², finite depth K=ln t/(ln3-(4/3)ln2)+O(sqrt(log(2t))), gain >=16t and <32t, uniformly bounded normalized affine carry. A legal bank word gives a positive integer ancestor x' of z and hence of y. For x>=3,
   x' <= z/(16t) = (16x+3)/(48t) < x/t.
Positivity is automatic for legal inverse words on positive roots. This arrival cannot pass through x, because x had no smaller ancestor. Thus H(x)=1 and the actual second path is fresh at y in the incoming-edge sense, not just a later meeting.

Since m → 32m+17 is bijective mod3^K, CRT counts the bank on x=6m+3 in [X,2X] with relative error O(3^K/X), even for sparse selected residues. Put gamma=(ln3-(4/3)ln2)/ln3. Uniformly for 2<=t<=X^(gamma−eta), eta>0, there are at least c_eta X/t² initially novel odd roots with a smaller source x'<x/t meeting at forward shortcut clock exactly one; reverse odd-clock length is 2+O(log t). The incoming word begins EEOEO, so its first edge is literally different. For fixed t the same construction gives positive lower natural density without any all-time density transfer, and both the shortcut and ordinary initial novelty predicates agree on those roots.

This settles a nontrivial fixed cylinder version of the first fresh-merger question. It leaves general initially novel roots in residue1 mod3, high first-meeting times, and ordinary convergence unresolved.

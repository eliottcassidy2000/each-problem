# Cyclic Hamilton counts: divisibility comes from the named start

[Archive source](https://github.com/eliottcassidy2000/math/commit/d021f4aa5f1c31caf3bbd40e6ca150ed0203e2dc).

If a group G acts freely on vertices of a tournament, its action on ordered Hamilton paths is free too: an element fixing a path fixes the first vertex. For a cyclic tournament on n vertices, each orbit of paths contains exactly one path starting at zero, so H(T)=n·H_start=0(T) for every n, prime or composite. No period identities or primality tests are needed.

More generally every ordered directed simple k-vertex path has the same free action, whereas an unrooted directed cycle may have a nontrivial rotational stabilizer. In the cyclic interval tournament of odd order, the full forward cycle is fixed as an unrooted cycle by every rotation, although all its possible roots form one regular orbit. This is why the marked-start proof cannot simply be applied to unmarked cycle counts.

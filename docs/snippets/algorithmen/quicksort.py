def quicksort(liste):
    if len(liste) <= 1:
        return liste
    pivot = liste[0]
    kleiner = [x for x in liste if x < pivot]
    gleich  = [x for x in liste if x == pivot]
    groesser = [x for x in liste if x > pivot]
    return quicksort(kleiner) + gleich + quicksort(groesser)

print(quicksort([5, 2, 9, 1, 7, 3, 5]))

def bubblesort(liste):
    n = len(liste)
    for runde in range(n - 1):
        for i in range(n - 1 - runde):
            if liste[i] > liste[i + 1]:
                liste[i], liste[i + 1] = liste[i + 1], liste[i]
    return liste

print(bubblesort([5, 2, 9, 1, 7, 3]))

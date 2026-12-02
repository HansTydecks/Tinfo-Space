zahlen = [1, 4, 7, 9, 13, 18, 25, 31, 42, 56]
gesucht = 25

links = 0
rechts = len(zahlen) - 1
position = -1

while links <= rechts:
    mitte = (links + rechts) // 2
    if zahlen[mitte] == gesucht:
        position = mitte
        break
    elif zahlen[mitte] < gesucht:
        links = mitte + 1      # vordere Hälfte weg
    else:
        rechts = mitte - 1     # hintere Hälfte weg

print("Position:", position)

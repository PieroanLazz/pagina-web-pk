import pygame
import sys

# Inicializa pygame
pygame.init()

# Define colores
WHITE = (255, 255, 255)
BLACK = (0, 0, 0)
WIDTH, HEIGHT = 600, 600
DIMENSION = 8  # 8x8 tablero
SQ_SIZE = WIDTH // DIMENSION

# Inicializa pantalla
screen = pygame.display.set_mode((WIDTH, HEIGHT))
pygame.display.set_caption('Juego de Ajedrez')

# Cargar imágenes de piezas (asegúrate de tener imágenes de piezas)
pieces = ['b_pawn', 'w_pawn']  # Asegúrate de tener las imágenes en la carpeta
images = {}
for piece in pieces:
    images[piece] = pygame.image.load(f'{piece}.png')

def draw_board(screen):
    colors = [pygame.Color("white"), pygame.Color("gray")]
    for r in range(DIMENSION):
        for c in range(DIMENSION):
            color = colors[(r + c) % 2]
            pygame.draw.rect(screen, color, pygame.Rect(c * SQ_SIZE, r * SQ_SIZE, SQ_SIZE, SQ_SIZE))

def draw_pieces(screen, board):
    for r in range(DIMENSION):
        for c in range(DIMENSION):
            piece = board[r][c]
            if piece != "--":  # No hay pieza
                screen.blit(images[piece], pygame.Rect(c * SQ_SIZE, r * SQ_SIZE, SQ_SIZE, SQ_SIZE))

# Tablero inicial (solo peones para ejemplo)
board = [
    ["b_pawn", "--", "--", "--", "--", "--", "--", "w_pawn"],
    ["b_pawn", "--", "--", "--", "--", "--", "--", "w_pawn"],
    ["b_pawn", "--", "--", "--", "--", "--", "--", "w_pawn"],
    ["b_pawn", "--", "--", "--", "--", "--", "--", "w_pawn"],
    ["b_pawn", "--", "--", "--", "--", "--", "--", "w_pawn"],
    ["b_pawn", "--", "--", "--", "--", "--", "--", "w_pawn"],
    ["b_pawn", "--", "--", "--", "--", "--", "--", "w_pawn"],
    ["b_pawn", "--", "--", "--", "--", "--", "--", "w_pawn"],
]

# Bucle principal del juego
running = True
while running:
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            pygame.quit()
            sys.exit()

    draw_board(screen)
    draw_pieces(screen, board)
    pygame.display.flip()

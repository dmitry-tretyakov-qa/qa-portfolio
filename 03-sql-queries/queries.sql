-- 1. Проверка консистентности: поиск заказов без привязанных позиций (битые транзакции)
SELECT o.id AS order_id, o.user_id, o.created_at, o.status
FROM orders o
LEFT JOIN order_items oi ON o.id = oi.order_id
WHERE oi.id IS NULL
  AND o.created_at >= NOW() - INTERVAL '7 days';

-- 2. Сверка итоговой суммы заказа с суммой товаров в корзине
SELECT o.id, o.total_amount AS recorded_total, SUM(oi.price * oi.quantity) AS calculated_total
FROM orders o
JOIN order_items oi ON o.id = oi.order_id
GROUP BY o.id, o.total_amount
HAVING o.total_amount <> SUM(oi.price * oi.quantity);

-- 3. Топ-5 пользователей с наибольшим количеством отменённых заказов за последний месяц
SELECT user_id, COUNT(*) AS canceled_count
FROM orders
WHERE status = 'CANCELED'
  AND created_at >= DATE_TRUNC('month', CURRENT_DATE)
GROUP BY user_id
ORDER BY canceled_count DESC
LIMIT 5;

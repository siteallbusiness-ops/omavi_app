import React, { memo, useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useTranslation } from 'react-i18next';
import { EmptyState, ErrorState, LoadingState, Text } from '@components/ui';
import { ScreenLayout } from '@components/layouts';
import { useTheme } from '@theme';
import { formatDate } from '@utils/formatters';
import type { HomeFeedItem } from '@services/api/types';
import { useGetFeedQuery } from '../services/homeApi';

interface FeedItemProps {
  item: HomeFeedItem;
}

const FeedItem = memo<FeedItemProps>(({ item }) => {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.item,
        {
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.border,
          borderRadius: theme.borderRadius.lg,
          padding: theme.spacing.md,
          marginBottom: theme.spacing.sm,
        },
      ]}>
      <Text variant="heading">{item.title}</Text>
      <Text variant="body" color="secondary" style={{ marginTop: theme.spacing.xs }}>
        {item.description}
      </Text>
      <Text variant="caption" color="secondary" style={{ marginTop: theme.spacing.sm }}>
        {formatDate(item.createdAt)}
      </Text>
    </View>
  );
});

FeedItem.displayName = 'FeedItem';

export const HomeScreen = memo(() => {
  const { t } = useTranslation();
  const { data, isLoading, isError, refetch, isFetching } = useGetFeedQuery({});

  const renderItem = useCallback(
    ({ item }: { item: HomeFeedItem }) => <FeedItem item={item} />,
    [],
  );

  const keyExtractor = useCallback((item: HomeFeedItem) => item.id, []);

  if (isLoading) {
    return (
      <ScreenLayout>
        <LoadingState message={t('common.loading')} />
      </ScreenLayout>
    );
  }

  if (isError) {
    return (
      <ScreenLayout>
        <ErrorState message={t('common.error')} onRetry={refetch} />
      </ScreenLayout>
    );
  }

  const items = data?.data ?? [];

  return (
    <ScreenLayout padded={false}>
      <View style={styles.header}>
        <Text variant="title">{t('home.title')}</Text>
      </View>
      <FlashList
        data={items}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.listContent}
        onRefresh={refetch}
        refreshing={isFetching && !isLoading}
        ListEmptyComponent={
          <EmptyState
            title={t('common.noData')}
            description={t('common.noResults')}
          />
        }
      />
    </ScreenLayout>
  );
});

HomeScreen.displayName = 'HomeScreen';

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  item: {
    borderWidth: 1,
  },
});

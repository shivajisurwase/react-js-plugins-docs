---
id: notifications-system
title: Notifications & System Tables
sidebar_label: Notifications & System
---

# Notifications & System Tables

## WorkflowNotificationTemplate {#workflownotificationtemplate}
Email/push notification templates. Stores subject and body.

## WorkflowNotificationMapping {#workflownotificationmapping}
Links a workflow to a notification template. `FK: WorkflowKey, NotificationTemplateKey`

## NotificationQueue {#notificationqueue}
Queued notifications waiting to be sent. `FK: WorkflowInstanceKey`

## NotificationSettings {#notificationsettings}
App-level notification configuration.

## AppSettings {#appsettings}
Global app configuration key-value store.

## Documents {#documents}
Files attached to a workflow instance. `FK: WorkflowInstanceKey`

## ExternalApiSetting {#externalapisetting}
Credentials and config for external API calls (e.g. RelayCSP).

## Forms {#forms}
Form definitions linked to a workflow. `FK: WorkflowKey`

## UserAuthenticationLogs {#userauthenticationlogs}
Login and auth event history per user.

## UserPushNotificationDetails {#userpushnotificationdetails}
Device tokens for mobile push notifications.

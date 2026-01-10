<script>
    export default{
        name : "WelcomePage",
        props: ["name"]
    }
</script>

<template>
    <div>
        <h1>Welcome, {{ name }}</h1>
        <div>
            <button @click="$emit('continueToSubjects')">SUBJECTS</button>
        </div>
    </div>
</template>

<style scoped>
</style>

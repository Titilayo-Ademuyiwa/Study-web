<script>
    export default{
        name : "Topics",
        props : ["subject"]
    }
</script>

<template>
   <div>
    <h4>{{ subject }}</h4>
    <ul v-if = "subject === 'Mat'">
        <li>a</li>
    </ul>
    <ul v-if = "subject === 'Che'">
        <li>b</li>
    </ul>
    <ul v-if = "subject === 'Phy'">
        <li>c</li>
    </ul>
    <ul v-if = "subject === 'Bio'">
        <li>d</li>
    </ul>
    <ul v-if = "subject === 'Agric'">
        <li>e</li>
    </ul>
    <ul v-if = "subject === 'Geo'">
        <li>f</li>
    </ul>
    <ul v-if = "subject === 'Csc'">
        <li>g</li>
    </ul>
    <ul v-if = "subject === 'He'">
        <li>h</li>
    </ul>
    <ul v-if = "subject === 'Phe'">
        <li>i</li>
    </ul>
   </div>
</template>

<style scoped>
</style>
